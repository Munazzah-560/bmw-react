import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import styles from './Card.module.css'

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  cursor:'pointer',
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function BasicGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Item><img width={'100%'} src="https://www.bmw.com/content/dam/bmw/marketBMWCOM/bmw_com/categories/digital-journey/Smart-Assistance/sa-00-teaser-square.jpg?imwidth=1024" alt="" />
          </Item>
        </Grid>
        <Grid item xs={6}>
          <Item><img width={'100%'} src="https://www.bmw.com/content/dam/bmw/marketBMWCOM/bmw_com/categories/digital-journey/over-the-air/ota-00-teaser-square.jpg?imwidth=1024" alt="" /></Item>
        </Grid>
        <Grid item xs={6}>
          <Item className={styles.grid}><p className={styles.para}>Learn everything about <br /> BMW here</p>
          <p className={styles.news}>BMW News</p>
          </Item>
        </Grid>
        <Grid item xs={6}>
          <Item className={styles.card}><img width={'100%'} src="https://www.bmw.com/content/dam/bmw/marketBMWCOM/bmw_com/categories/freude/notes/n-16-media-hd.jpg?imwidth=1280" alt="" /></Item>
        </Grid>
        <Grid item xs={6}>
          <Item className={styles.video}><video width={'100%'} src="https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/Automotive%20Life/bmw-explained-logo/exl-01-stage-hd9.mp4"></video></Item>
        </Grid>
        <Grid item xs={5}>
          <Item className={styles.expert}><p className={styles.become}>Become a BMW expert</p>
          <p className={styles.explain}>BMW Explained</p>
          </Item>
        </Grid>

      </Grid>
    </Box>
  );
}

