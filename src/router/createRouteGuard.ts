import type {Router} from "vue-router";

const createRouteGuards = (router: Router) => {
    router.beforeEach(async (to: any, from: any, next: any) => {
        // 放行：next()
        // 重定向：next(路径字符串或路由对象)
        console.log(to, from);
        next();
    })
}

export default createRouteGuards;