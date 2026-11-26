import { useState } from 'react';
import axios from 'axios';
import { Paper, Typography, TextField, Box } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';
import BackButton from '../../../components/buttons/BackButton';

export default function StepAddress({ order, setOrder, onNext, onBack, apiUrl }: any) {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  const onCityChange = (value: string) => {
    setOrder({ ...order, city: value });
    axios.get(apiUrl + '/cities?q=' + value).then((res) => setSuggestions(res.data));
  };

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 11 of 12</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Where should we deliver?
      </Typography>
      <TextField label="Street" fullWidth value={order.street || ''} onChange={(e) => setOrder({ ...order, street: e.target.value })} />
      <TextField
        label="House / apartment number"
        fullWidth
        sx={{ mt: 3 }}
        value={order.houseNumber || ''}
        onChange={(e) => setOrder({ ...order, houseNumber: e.target.value })}
      />
      <TextField label="Start typing your city" fullWidth sx={{ mt: 3 }} value={order.city || ''} onChange={(e) => onCityChange(e.target.value)} />
      <Box sx={{ maxHeight: 200, overflow: 'auto', mt: 1 }}>
        {suggestions.map((c) => (
          <div
            key={c.id}
            className="clickable"
            style={{ padding: 8, borderBottom: '1px solid #eee' }}
            onClick={() => {
              setOrder({ ...order, city: c.name });
              setSuggestions([]);
            }}
          >
            {c.name}
          </div>
        ))}
      </Box>
      <TextField
        label="Postal code"
        fullWidth
        sx={{ mt: 3 }}
        value={order.postalCode || ''}
        onChange={(e) => setOrder({ ...order, postalCode: e.target.value })}
      />
      <BackButton onClick={onBack} />
      <NextButton onClick={onNext} />
    </Paper>
  );
}
