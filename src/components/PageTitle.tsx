import { Typography } from '@mui/material';

export default function PageTitle({ title, subtitle }: any) {
  return (
    <div style={{ marginBottom: 36 }}>
      <Typography variant="h3" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </div>
  );
}
