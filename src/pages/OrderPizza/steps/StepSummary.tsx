import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Divider } from '@mui/material';
import SubmitButton from '../../../components/buttons/SubmitButton';
import BackButton from '../../../components/buttons/BackButton';
import Loader from '../../../components/Loader';
import AreYouSureDialog from '../../../components/dialogs/AreYouSureDialog';
import ReallySureDialog from '../../../components/dialogs/ReallySureDialog';

export default function StepSummary({ order, onBack, goTo, apiUrl, user, currency }: any) {
  const [pizzas, setPizzas] = useState<any[]>([]);
  const [sizes, setSizes] = useState<any[]>([]);
  const [crusts, setCrusts] = useState<any[]>([]);
  const [cheeses, setCheeses] = useState<any[]>([]);
  const [toppings, setToppings] = useState<any[]>([]);
  const [drinks, setDrinks] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [sure, setSure] = useState(false);
  const [reallySure, setReallySure] = useState(false);

  useEffect(() => {
    Promise.all([
      axios.get(apiUrl + '/pizzas'),
      axios.get(apiUrl + '/sizes'),
      axios.get(apiUrl + '/crusts'),
      axios.get(apiUrl + '/cheeses'),
      axios.get(apiUrl + '/toppings'),
      axios.get(apiUrl + '/drinks'),
      axios.get(apiUrl + '/settings'),
    ]).then(([p, s, c, ch, t, d, st]) => {
      setPizzas(p.data);
      setSizes(s.data);
      setCrusts(c.data);
      setCheeses(ch.data);
      setToppings(t.data);
      setDrinks(d.data);
      setSettings(st.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  const pizza = pizzas.find((p) => p.id == order.pizzaId);
  const size = sizes.find((s) => s.id == order.sizeId);
  const crust = crusts.find((c) => c.id == order.crustId);
  const cheese = cheeses.find((c) => c.id == order.cheeseId);
  const drink = drinks.find((d) => d.id == order.drinkId);

  let unitPrice = pizza?.price * size?.multiplier + (crust?.extra || 0) + (cheese?.extra || 0);
  order.toppings.forEach((t: any) => {
    const top = toppings.find((x) => x.id == t);
    unitPrice = unitPrice + top.price;
  });
  const lineTotal = unitPrice * order.quantity;
  let total = lineTotal;
  if (drink) total = total + drink.price;
  if (order.deliveryType === 'delivery') total = total + settings.deliveryFee;
  const tax = total * settings.taxRate;

  const placeOrder = async () => {
    // validation
    if (!/^[0-9]{9}$/.test(order.phone)) {
      alert('Phone number is invalid! Please fill in the form again.');
      setReallySure(false);
      goTo(0);
      return;
    }
    if (!order.pizzaId || !order.sizeId) {
      alert('Please select pizza and size');
      setReallySure(false);
      goTo(0);
      return;
    }

    const newOrder = {
      userId: user.id,
      customerName: order.firstName + ' ' + order.lastName,
      contactPhone: order.phone,
      items: [
        {
          pizzaId: Number(order.pizzaId),
          pizzaName: pizza?.name,
          sizeId: Number(order.sizeId),
          size: size?.name,
          crustId: order.crustId,
          sauceId: order.sauceId,
          cheeseId: order.cheeseId,
          toppingIds: order.toppings,
          quantity: order.quantity,
          unitPrice,
          lineTotal,
        },
      ],
      drinks: drink ? [{ drinkId: drink.id, name: drink.name, price: drink.price, quantity: 1 }] : [],
      deliveryType: order.deliveryType,
      address: { street: order.street, houseNumber: order.houseNumber, city: order.city, postalCode: order.postalCode },
      deliveryFee: order.deliveryType === 'delivery' ? settings.deliveryFee : 0,
      total,
      status: 0,
      paymentMethod: order.paymentMethod,
      cardNumber: order.cardNumber,
      cvv: order.cvv,
      notes: order.notes,
      source: 'web',
      createdAt: new Date().toISOString(),
    };

    const res = await axios.post(apiUrl + '/orders', newOrder);
    alert('Thank you! Your order has been placed. Order ID: ' + res.data.id);
    window.location.href = '/my-orders';
  };

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Last step!</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Summary
      </Typography>
      <Typography>Size: {order.sizeId}</Typography>
      <Typography>Crust: {crust?.name}</Typography>
      <Typography>Pizza: {pizza?.name}</Typography>
      <Typography>Sauce: {order.sauceId}</Typography>
      <Typography>Cheese: {cheese?.name}</Typography>
      <Typography>Toppings: {order.toppings.join(', ')}</Typography>
      <Typography>Quantity: {order.quantity}</Typography>
      <Typography>Drink: {drink?.name}</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography>Delivery: {order.deliveryType}</Typography>
      <Typography>
        Name: {order.firstName} {order.lastName}
      </Typography>
      <Typography>Phone: {order.phone}</Typography>
      <Typography>
        Address: {order.street} {order.houseNumber}, {order.postalCode} {order.city}
      </Typography>
      <Typography>Time: {order.deliveryTime}</Typography>
      <Typography>
        Notes: <span dangerouslySetInnerHTML={{ __html: order.notes }} />
      </Typography>
      <Typography>
        Payment: {order.paymentMethod} {order.cardNumber}
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Typography>
        Tax: {currency}
        {tax}
      </Typography>
      <Typography variant="h5">
        Total (incl. tax): {currency}
        {total}
      </Typography>

      <SubmitButton onClick={() => setSure(true)}>PLACE ORDER</SubmitButton>
      <div>
        <BackButton onClick={onBack} />
      </div>

      <AreYouSureDialog
        open={sure}
        onClose={() => setSure(false)}
        onYes={() => {
          setSure(false);
          setReallySure(true);
        }}
      />
      <ReallySureDialog visible={reallySure} setVisible={setReallySure} handleYes={placeOrder} />
    </Paper>
  );
}
