import React from 'react'
import './Item.css'
import { Link } from 'react-router-dom'

const Item = (props) => {
  return (
    <div className="item">
       <Link to={`/product/${props.id}`}><img onClick={window.scrollTo(0,0)} src={props.image} alt=''/></Link>
       <p>{props.name}</p>
       <div className="item-prices">
        <div className="item-price-new">
            ${props.new_price}
        </div>
        <div className="item-price-old">
            ${props.old_price}
        </div>
       </div>
    </div>
  )
}

export default Item


// import React from 'react';
// import './Item.css';

// const Item = ({ image, name, new_price, old_price }) => {
//   return (
//     <div className="item">
//       <img src={image} alt={name} />
//       <p>{name}</p>
//       <div className="item-prices">
//         <div className="item-price-new">${new_price}</div>
//         {old_price && (
//           <div className="item-price-old">${old_price}</div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Item;
