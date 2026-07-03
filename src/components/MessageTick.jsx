import React from 'react'
import Send from '../assets/Send.svg'
import Delivered from '../assets/Delivered.svg'
import Seen from '../assets/Seen.svg'





const MessageTick = ({ status }) => {
  switch (status) {
    case 'sent':
      return <Send width={20} height={20} />;

    case 'delivered':
      return <Delivered width={20} height={20} />;

    case 'read':
      return <Seen width={20} height={20} />;

    default:
      return null;
  }
};

export default MessageTick