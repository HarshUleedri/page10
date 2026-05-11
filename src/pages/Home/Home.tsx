import Cta from './component/Cta';
import EasyToUse from './component/EasyToUse';
import Hero from './component/Hero';
import PaymentSpeed from './component/PaymentSpeed';
import Rewards from './component/Rewards';
import Secure from './component/Secure';

const Home = () => {
  return (
    <>
      <Hero />
      <EasyToUse />
      <Rewards />
      <Secure />
      <PaymentSpeed />
      <Cta />
    </>
  );
};

export default Home;
