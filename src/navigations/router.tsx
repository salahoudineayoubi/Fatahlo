import type { RouteObject } from "react-router-dom"
import { createBrowserRouter } from "react-router-dom"
import mainNavigation from "./main"
import CustomerNavigation from "./admin"

const router: RouteObject[] = []

router.push( ...mainNavigation, ...CustomerNavigation)

export default createBrowserRouter(router)
