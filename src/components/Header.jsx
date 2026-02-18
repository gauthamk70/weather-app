import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';



function Header() {

    return (
        <div>

            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >
                            <img style={{ width: '40px' }} src="https://cdn-icons-png.freepik.com/256/7084/7084505.png?semt=ais_white_label" alt="" />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            

                        </Typography>
                       
                            <Button color="inherit">Weather App</Button>


                    </Toolbar>
                </AppBar>
            </Box>




        </div>
    )
}

export default Header
