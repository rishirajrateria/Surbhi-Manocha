import { llms } from "@/lib/llms";
export const revalidate = 3600;
export const GET = () => llms(false);
