import { Router } from "express";
import { createGroup } from "../controller/group.controller.js";

const router = Router();

// Define your authentication routes here
router.post('/create-group', createGroup)