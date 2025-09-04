import { Button } from "../buttons/Button";

export const Modal = ({ children, handleCancel, handleSubmit }) => {
  return (
    <form className="fixed p-6 rounded-4xl border-2 border-green-700 bg-white w-[500px] h-80 flex items-center justify-between flex-col">
      {children}
      <div className="flex justify-center gap-10 items-center">
        <Button handleClick={handleCancel} color="ghost">
          Cancel
        </Button>
        <Button handleClick={handleSubmit}>Submit</Button>
      </div>
    </form>
  );
};
