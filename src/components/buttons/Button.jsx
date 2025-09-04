import { tv } from "tailwind-variants";

const button = tv({
  base: "py-1.5 px-3 rounded-[10px] uppercase cursor-pointer border-2",
  variants: {
    color: {
      primary:
        "bg-green-800 border-green-800 text-white hover:bg-green-500 hover:border-green-500 ",
      ghost:
        "bg-white border-transparent text-black hover:bg-green-700 hover:border-green-700 hover:text-white",
      outline:
        "bg-white border-green-700 text-black hover:bg-green-700 hover:text-white ",
    },
  },
});
export const Button = ({ color = "primary", children, handleClick }) => {
  return (
    <button onClick={handleClick} className={button({ color })}>
      {children}
    </button>
  );
};
