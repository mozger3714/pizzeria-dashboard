import { List, ListSubheader } from '@mui/material';
import SidebarMenuItem from './SidebarMenuItem';

export default function SidebarMenu(props: any) {
  return (
    <List sx={{ pt: 2 }}>
      {props.items.map((item: any, index: number) =>
        item.section ? (
          <ListSubheader key={index} sx={{ lineHeight: '36px', mt: 2, fontWeight: 900, color: '#999' }}>
            {item.section}
          </ListSubheader>
        ) : (
          <SidebarMenuItem key={index} item={item} user={props.user} role={props.role} />
        )
      )}
    </List>
  );
}
