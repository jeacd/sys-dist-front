import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import { useState } from 'react';

import ProducerComp from './components/ProducerComp';
import ConsumerComp from './components/ConsumerComp';

function App() {
  const [prodsUpdated, setProdsUpdated] = useState(false);

  const handleProductAdded = (state) => {
    setProdsUpdated(state);
  };

  return (
    <Box sx={{ 
      display: 'flex',
      flexDirection: 'row',
      width: '100vw',
      height: '100vh'
    }}>
      
      <Box sx={{ 
        width: '50%',
        p: 2
      }}>
        <ProducerComp
          onProductAdded={handleProductAdded}
        />
      </Box>

      <Divider orientation="vertical" variant="middle" flexItem />
      
      <Box sx={{ 
        width: '50%',
        p: 2
      }}>
        <ConsumerComp
          refreshTrigger={prodsUpdated}
          getFinished={handleProductAdded}
        />
      </Box>

    </Box>
  );
}

export default App;