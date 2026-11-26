import * as Icons from '@mui/icons-material';
import { FaBug, FaPizzaSlice } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

const reactIcons: any = {
  FaBug: <FaBug size={20} />,
  FaPizzaSlice: <FaPizzaSlice size={20} />,
};

export default function SidebarMenuItem({ item }: any) {
  const Icon = (Icons as any)[item.icon];

  const content = (
    <>
      <ListItemIcon sx={{ minWidth: 40 }}>{item.reactIcon ? reactIcons[item.reactIcon] : <Icon />}</ListItemIcon>
      <ListItemText primary={item.label} primaryTypographyProps={{ noWrap: true, fontSize: 15 }} />
    </>
  );

  if (item.external) {
    // TODO: why does this reload the page?
    return (
      <ListItemButton component="a" href={item.path} sx={{ py: 1.5 }}>
        {content}
      </ListItemButton>
    );
  }

  return (
    <ListItemButton component={Link} to={item.path} sx={{ py: 1.5 }}>
      {content}
    </ListItemButton>
  );
}
