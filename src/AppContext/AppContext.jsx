import { createContext, useEffect, useState } from "react";
import {useNavigate } from "react-router-dom";

export const AppContext = createContext();


const AppContextProvider = ({children}) =>{
    const [user, setUser] = useState(() =>{
        const storedUser = localStorage.getItem('user');
        console.log("user:", storedUser)
        return storedUser ? JSON.parse(storedUser) : null;
    }); 

    const [inCart, setInCart] = useState(()=>{
        const storedCart = localStorage.getItem('incart');
        return storedCart && storedCart !== "undefined" ? JSON.parse(storedCart) : [];
    });

    const [shippingDetails, setShippingDetails] = useState(() =>{
        const storedAddress = localStorage.getItem('shippingDetails');
        return storedAddress ? JSON.parse(storedAddress) : { fullName: "", phone: "", address: "" }
    })
    
    const [showLogin, setShowLogin] = useState(false);
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [products, setProducts] = useState([])
    const [admin, setAdmin] = useState(null);
    
    const navigate = useNavigate()

    const addToCart = (product) =>{
        const items = inCart.find((item) => item.id === product.id);
        if (items){
            setInCart(
                inCart.map((item) =>
                    item.id === product.id ? {...item, quantity: item.quantity + 1} : item
                )
            )
        }
        else{
            setInCart([...inCart, {...product, quantity:1}]);
            }
    };

    const getCartCount = () =>{
        return inCart.reduce((sum, item) => sum + item.quantity, 0)
    }

    const increaseQuantity = (productId) =>{
        setInCart(prev => prev.map(item =>
            item.id === productId ? {...item, quantity: item.quantity + 1} : item
        ))
    };

    const decreaseQuantity = (productId) =>{
        setInCart(prev => prev.map(item =>
            item.id === productId ? {...item, quantity: item.quantity - 1} : item
        ).filter(item => item.quantity> 0)    
    )
    }

    const logOut = () =>{
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        localStorage.removeItem('incart')
        setToken("")
        setUser(null)
        navigate("/")
    }

    const adminLogOut = () =>{
    localStorage.removeItem("adminToken");
    navigate("/adminpanel")

  }

    useEffect(()=>{
        localStorage.setItem('incart', JSON.stringify(inCart))
    },[inCart])

    useEffect(()=>{
        if (user){
            localStorage.setItem('user', JSON.stringify(user))
        }
    }, [user])

    useEffect(()=>{
        localStorage.setItem('shippingDetails', JSON.stringify(shippingDetails))
    }, [shippingDetails])
    

    const clearCart = () =>{
        setInCart([]);
        localStorage.removeItem('incart')
    }
    //Total amount
    const totalAmount = inCart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <AppContext.Provider value={{user, setUser, inCart, setInCart, shippingDetails, setShippingDetails, addToCart, getCartCount, showLogin, setShowLogin, increaseQuantity, decreaseQuantity, logOut,adminLogOut, totalAmount,token, setToken ,backendUrl, products, setProducts, clearCart, admin, setAdmin}}>
            {children}
        </AppContext.Provider>
    )
    
}

export default AppContextProvider;