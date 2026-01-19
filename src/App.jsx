import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Component/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import CRMSoftware from './Pages/CRM'
import LogoBranding from './Pages/LogoBranding'
import WebsiteDesign from './Pages/WebDesign'
import WebDevelopment from './Pages/WebDevelopment'
import MobileAppDevelopment from './Pages/MobileApp'
import DigitalStrategyAnalytics from './Pages/DigitalStretegyAnalytics'
import ProgrammaticAdvertising from './Pages/Pragramming'
import PPCGoogleAdwords from './Pages/PPCGoogle'
import OnlineReputationManagement from './Pages/OnlineReputation'
import EcommerceServices from './Pages/Ecommerce'
import Services from './Pages/Services'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        }
        ,{
          path:"/about",
          element:<About/>
        }
        ,{
          path:"/contact",
          element:<Contact/>
        }
        ,{
          path:"/services/crm-application-software",
          element:<CRMSoftware/>
        }
        ,{
          path:"/services/logo-&-branding",
          element:<LogoBranding/>
        }
        ,{
          path:"/services/website-design",
          element:<WebsiteDesign/>
        }
        ,{
          path:"/services/web-development",
          element:<WebDevelopment/>
        }
        ,{
          path:"/services/mobile-app-development",
          element:<MobileAppDevelopment/>
        }
        ,{
          path:"/services/digital-strategy-&-analytics",
          element:<DigitalStrategyAnalytics/>
        }
        ,{
          path:"/services/programmatic-advertising",
          element:<ProgrammaticAdvertising/>
        }
        ,{
          path:"/services/ppc-services-(google-adwords)",
          element:<PPCGoogleAdwords/>
        }
        ,{
          path:"/services/online-reputation-management",
          element:<OnlineReputationManagement/>
        }
        ,{
          path:"/services/ecommerce-services",
          element:<EcommerceServices/>
        }
        ,{
          path:"/services",
          element:<Services/>
        }
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App