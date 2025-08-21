import React from 'react'
import {Line, Doughnut} from "react-chartjs-2"
import {CategoryScale, Chart as ChartJS, Tooltip, Filler, LinearScale, PointElement, LineElement, ArcElement, Legend } from "chart.js"
import { Background } from '../constants/color'
import { getLast7Days } from '../lib/features'
import { yellow } from '@mui/material/colors'


ChartJS.register( CategoryScale, Tooltip, Filler, LinearScale, PointElement, LineElement, ArcElement, Legend   )

const labels = getLast7Days()

const lineChartOptions = {
       responsive: true,
       plugins:{
          legend:{
             display: false,
             labels: {
                 color: "black",
                 font:{
                    size: 15,
                    weight: "bold",
                 }
             }
          },
          title:{
             display: false,
          },
       },

       scales:{
        x:{
            border: {
                color: 'black', //  X-axis line
                width: 4,
            },
            ticks: {
                color: 'black', // X-axis labels color (Blue)
                font: {
                    size: 15, // Change this value to adjust font size
                    weight: 'bold'
                },
            },
            grid:{
                display: false,
            },
            //display: false,
        },
        y:{
            border: {
                color: 'black', //  Y-axis line
                width: 4,
            },
            ticks: {
                color: 'black', // Y-axis labels color (Blue)
                font: {
                    size: 15, // Change this value to adjust font size
                    weight: 'bold',
                },
            },
            beginAtZero: true,
            grid:{
                display: false,
            }
           // display: false,
        },
       },
}




const LineCharts = ({value=[]}) => {
  
    const data = {
        labels: labels,
        datasets: [
           
           {
            data:value,
            label: "Message",
            fill: true,
            backgroundColor:"rgba(249, 241, 8, 0.6)",
            borderColor: "rgba(249, 241, 8, 0.93)"
          },
          
        ],
        
    }
  return (
             <Line data={data}  options={lineChartOptions}  />
  )
}





const doughtnutOption = {
      
       responsive:true,
       maintainAspectRatio: false, // Allows the chart to resize freely
       aspectRatio: 1, // Adjust the aspect ratio (1 = square, lower values make it more rectangular)
       plugins: {
          legend:{
            display: false,
          },
          title:{
            display: false,
          },
       },
       
}

const DoughnutChart = ({value=[], labels=[]}) => {

    const data = {
        labels: labels,
        datasets: [
           
           {
            data:value,
            label: "Messages",
            fill: true,
            backgroundColor:["rgba(249, 241, 8)", "rgba(249, 8, 205)"],
            hoverBackgroundColor: ["black", "black"],
            borderColor: ["rgba(249, 241, 8)", "rgba(249, 8, 205)"],
            offset: 20,
          },
          
        ],
        
    }
    return (
         <Doughnut style={{zIndex: 10}} data={data} options={doughtnutOption} />
    )
}

export {
             LineCharts, DoughnutChart
}