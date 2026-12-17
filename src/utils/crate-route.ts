import { Hono } from "hono";
import type { Variables } from "../context";

export const createRouter = () => {
	const router = new Hono<{ Variables: Variables }>();
	return router;
};
