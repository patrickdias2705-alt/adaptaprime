const shapes = {
  cart: "M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  truck: "M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2M2 17h2m4 1a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M15 13h6",
  bolt: "M13.7 2 4 14h6.8l-.7 8L20 9.7h-7.1L13.7 2Z",
  expand: "M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  tag: "M3 4h9l9 9-8 8-10-10V4Zm5 4a.7.7 0 1 0 0 .01",
  privacy: "M12 2 4 5v6c0 5.1 3.4 8.5 8 11 4.6-2.5 8-5.9 8-11V5zM8.6 11.7l2.3 2.3 4.8-5",
  settings: "M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  close: "M6 6l12 12M6 18 18 6",
  plus: "M4 12h16M12 4v16",
  headset: "M3 15v-3a9 9 0 0 1 18 0v5q0 4-5 4h-3M3 12h4v6H5q-2 0-2-2zM21 12h-4v6h3",
  cube: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10",
  box: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10m-5-17 10 5v4",
};
export function StoreIcon({name}: {name: keyof typeof shapes | "whatsapp"}) {
  if (name === "whatsapp") return <i className="store-whatsapp" aria-hidden="true" />;
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]} /></svg>;
}
