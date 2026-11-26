import { useState } from 'react';
import { Stepper, Step, StepLabel, Box } from '@mui/material';
import StepWelcome from './steps/StepWelcome';
import StepSize from './steps/StepSize';
import StepCrust from './steps/StepCrust';
import StepPizza from './steps/StepPizza';
import StepSauce from './steps/StepSauce';
import StepTopping from './steps/StepTopping';
import StepAnotherTopping from './steps/StepAnotherTopping';
import StepQuantity from './steps/StepQuantity';
import StepDrink from './steps/StepDrink';
import StepDeliveryType from './steps/StepDeliveryType';
import StepName from './steps/StepName';
import StepPhone from './steps/StepPhone';
import StepAddress from './steps/StepAddress';
import StepDeliveryTime from './steps/StepDeliveryTime';
import StepPayment from './steps/StepPayment';
import StepSummary from './steps/StepSummary';

const STEP_LABELS = [
  'Start',
  'Size',
  'Crust',
  'Pizza',
  'Sauce & cheese',
  'Topping',
  'More toppings?',
  'Quantity',
  'Drink',
  'Delivery',
  'Name',
  'Phone',
  'Address',
  'Time & notes',
  'Payment',
  'Summary',
];

export default function OrderWizard(props: any) {
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<any>({ toppings: [], quantity: 1 });

  const next = () => {
    setStep(step + 1);
    window.scrollTo(0, 0);
  };
  const back = () => setStep(step - 1);
  const goTo = (s: number) => setStep(s);
  const reset = () => {
    setOrder({ toppings: [], quantity: 1 });
    setStep(0);
  };

  let content = null;
  switch (step) {
    case 0:
      content = <StepWelcome onNext={next} user={props.user} />;
      break;
    case 1:
      content = <StepSize order={order} setOrder={setOrder} onNext={next} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 2:
      content = <StepCrust order={order} setOrder={setOrder} onNext={next} onBack={back} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 3:
      content = <StepPizza order={order} setOrder={setOrder} onNext={next} reset={reset} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 4:
      content = <StepSauce order={order} setOrder={setOrder} onNext={next} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 5:
      content = <StepTopping order={order} setOrder={setOrder} goTo={goTo} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 6:
      content = <StepAnotherTopping order={order} goTo={goTo} user={props.user} />;
      break;
    case 7:
      content = <StepQuantity order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 8:
      content = <StepDrink order={order} setOrder={setOrder} onNext={next} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 9:
      content = <StepDeliveryType order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 10:
      content = <StepName order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 11:
      content = <StepPhone order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 12:
      content = <StepAddress order={order} setOrder={setOrder} onNext={next} onBack={back} apiUrl={props.apiUrl} user={props.user} />;
      break;
    case 13:
      content = <StepDeliveryTime order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 14:
      content = <StepPayment order={order} setOrder={setOrder} onNext={next} user={props.user} />;
      break;
    case 15:
      content = (
        <StepSummary order={order} setOrder={setOrder} onBack={back} goTo={goTo} apiUrl={props.apiUrl} user={props.user} currency={props.currency} />
      );
      break;
  }

  return (
    <Box>
      <Stepper activeStep={step} alternativeLabel sx={{ mb: 4 }}>
        {STEP_LABELS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {content}
    </Box>
  );
}
