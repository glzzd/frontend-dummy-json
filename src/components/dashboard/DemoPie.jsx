import { Pie } from '@ant-design/plots';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: 'asdf', value: 27 },
      { type: 'asf', value: 25 },
      { type: 'asdf', value: 18 },
      { type: 'asdfaesdfdsaf', value: 159 },
      { type: 'saf', value: 10 },
      { type: 'asdfasdf', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

export default DemoPie;