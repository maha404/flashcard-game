import Logo from '../assets/images/logo-large.svg';
import Tabs from './Tabs';

export default function NavBar() { 
    return (
        <div className='navigation-bar'>
          <div>
            <img src={Logo} alt="" />
          </div>
          <Tabs />
        </div>
    );
}