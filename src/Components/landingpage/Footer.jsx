import React from 'react';
import { Box, Grid, Typography, Link, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <Box sx={{background:'black', color: '#fff', padding: '20px 0' }}>
        <ul className={styles.footer}>
            <li><a href="#">English</a></li>
            <li><a href="#">Deutsch </a></li>
            <li><a href="#">Italiano </a></li>
            <li><a href="#">Français </a></li>
            <li><a href="#">Español </a></li>
            <li><a href="#">日本語</a></li>
        </ul>
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={9} sm={3}>
          <Typography variant="h6" sx={{marginTop:'50px',marginLeft:'40px',}}>
            Quick Links
            <hr />
          </Typography>
          <Typography variant="body2" sx={{ marginTop:'50px',marginLeft:'40px',fontSize:'18px',  }}>
            <ul className={styles.quick}>
                <li><a href="#">Home</a></li>
                <li><a href="#">BMW in your country</a></li>
                <li><a href="#">BMW Group Careers</a></li>
                <li><a href="#">EU Detergents</a></li>
                <li><a href="#">Regulation</a></li>
                <li><a href="#">REACH Regulation</a></li>
                <li><a href="#">Compatibility Check</a></li>
                <li><a href="#">Accessories Update</a></li>
                <li><a href="#">Connected Test</a></li>
                <li><a href="#">Vehicle</a></li>
                <li><a href="#">Service Page</a></li>
                <li><a href="#">Charging Products</a></li>
                <li><a href="#">Cooperation Test Car</a></li>
                <li><a href="#">EU Battery</a></li>
                <li><a href="#">REGULATION</a></li>
            </ul>
          </Typography>
        </Grid>

        <Grid item xs={9} sm={3}>
          <Typography variant="h6" sx={{marginTop:'50px',marginLeft:'40px',}}>
          More BMW Websites 
          <hr />
  
        </Typography>
        <Typography variant="body2" sx={{ marginTop:'50px',marginLeft:'40px',fontSize:'18px',  }}>
            <ul className={styles.quick}>
                <li><a href="#">BMW M</a></li>
                <li><a href="#">BMW M Motorsport</a></li>
                <li><a href="#">BMW Golfsport</a></li>
                <li><a href="#">BMW M Driving</a></li>
                <li><a href="#">Experience</a></li>
                <li><a href="#">BMW Welt</a></li>
                <li><a href="#">BMW Group Classic</a></li>
                <li><a href="#">BMW</a></li>
                <li><a href="#">Corporate/Direct</a></li>
                <li><a href="#">Sales</a></li>
                <li><a href="#">BMW Group</a></li>
                <li><a href="#">BMW Group Culture</a></li>
                <li><a href="#">BMW ConnectedDrive</a></li>
                <li><a href="#">Upgrades</a></li>
            </ul>
            </Typography>

        </Grid>


        <Grid item xs={9} sm={3}>
          <Typography variant="h6" sx={{marginTop:'50px',marginLeft:'40px',}}>

          BMW.com
          <hr />
  
        </Typography>
        <Typography variant="body2" sx={{ marginTop:'50px',marginLeft:'40px',fontSize:'18px',  }}>
            <ul className={styles.quick}>
                <li><a href="#">About BMW.com</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Cookies</a></li>
                <li><a href="#">Imprint</a></li>
                <li><a href="#">Legal Notice / Dta</a></li>
                <li><a href="#">protection</a></li>
                
            </ul>
            </Typography>

        </Grid>


        <Grid item xs={9} sm={3}>
          <Typography variant="h6" sx={{ marginTop:'50px',marginLeft:'40px', }}>
            Visit us on
            <hr />
          </Typography>
          <Typography variant="body2" sx={{ marginTop:'50px',marginLeft:'40px',fontSize:'18px',  }}>
            <ul className={styles.quick}>
                <li><a href="#">FaceBook</a></li>
                <li><a href="#">X</a></li>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Youtube</a></li>
                
            </ul>
            </Typography>
        </Grid>
      </Grid>
      <Typography>
        <h4>© BMW AG 2025</h4>
      </Typography>

    </Box>

  );
};

export default Footer;