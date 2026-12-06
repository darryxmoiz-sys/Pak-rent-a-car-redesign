import { CallBtn, WaBtn } from "./ui";
export default function StickyBar() {
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ice/10 bg-obsidian/95 p-2 backdrop-blur md:hidden"><CallBtn className="!rounded-xl" /><WaBtn className="!rounded-xl" label="WhatsApp" /></div>;
}
