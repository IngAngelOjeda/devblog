package com.devblog.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Reenvía todas las rutas no-API a index.html para que Angular maneje el routing.
 * Las rutas /api/** son atendidas primero por ArticleController (Spring las resuelve por especificidad).
 */
@Controller
public class SpaController {

    @RequestMapping(value = { "/", "/{path:[^\\.]*}", "/{path:[^\\.]*}/**" })
    public String forward() {
        return "forward:/index.html";
    }
}
