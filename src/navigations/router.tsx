import type { RouteObject } from "react-router-dom"
import { createBrowserRouter } from "react-router-dom"

import publicNavigation from "./public"
import mainNavigation from "./main"
import CustomerNavigation from "./customer"

const router: RouteObject[] = []

router.push(...publicNavigation, ...mainNavigation, ...CustomerNavigation)

export default createBrowserRouter(router)
