import React from 'react';
import { Box,Button,List, Divider, ListItem, ListItemButton, ListItemText, SwipeableDrawer  } from '@mui/material';


function DashBoardPage(){

const [data, setData]=useState([]);

const  apiData=async ()=>{
    const rawdata= await fetch("https://dummyjson.com/recipes")

       let newData= rawdata.json()

       setData(newData);
}

type Anchor = 'top' | 'left' | 'bottom' | 'right';

useEffect(()=>{
    
apiData();
}, [])

    const [state, setState] = useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
    (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event &&
        event.type === 'keydown' &&
        ((event as React.KeyboardEvent).key === 'Tab' ||
          (event as React.KeyboardEvent).key === 'Shift')
      ) {
        return;
      }

      setState({ ...state, [anchor]: open });
    };

  const list = (anchor: Anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List>
        {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );


return(

    <>
{(['left', 'right', 'top', 'bottom'] ).map((anchor) => (
        <React.Fragment key={anchor}>
          <Button onClick={toggleDrawer(anchor, true)}>{anchor}</Button>
          <SwipeableDrawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            onOpen={toggleDrawer(anchor, true)}
          >
            {list(anchor)}
          </SwipeableDrawer>
        </React.Fragment>
      ))}


      <div className="header">
        Dashboard
      </div>
    
<div className="userProfile">
  
</div>

<div >

data.map((totalorder, revenue, users, pending)=>{
    
          <div key={id}>
     <p>totalOrder:{totalorder}</p>
     <p>revenue:{revenue}</p>
     <p>totalusers:{users}</p>
     <p>pendingOrders:{pending}</p>
     </div>
    
})

</div>

<ul>
    <li>order1</li>
    <li>order2</li>
    <li>order3</li>
    <li>order4</li>
</ul>

    </>
)

}


export default DashBoardPage;