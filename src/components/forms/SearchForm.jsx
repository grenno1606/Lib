import { Button } from "../buttons/Button";

export const SearchForm = () => {
  return (
    <div className="border-2 border-green-700 w-fit rounded-[12px] pl-3 overflow-hidden my-4 mx-auto">
      <input className="outline-none" type="text" placeholder="Tim kiem..." />
      <Button color="ghost">Tim Kiem</Button>
    </div>
  );
};
