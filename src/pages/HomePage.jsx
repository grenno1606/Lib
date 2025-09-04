import { createContext, useState } from "react";
import { Modal } from "../components/forms/Modal";
import { SearchForm } from "../components/forms/SearchForm";
import { Table } from "../components/tables/Table";
const LibContext = createContext(null);
export const HomePage = () => {
  const [books, setBooks] = useState([
    {
      ten: "do toi",
      tacgia: "do toi",
      theloai: "do sieu toi",
      namxb: 2025,
      trangthai: true,
    },
  ]);
  return (
    <>
      <LibContext value={{ books, setBooks }}>
        <div className="">
          <SearchForm></SearchForm>
          {/* <Modal>
          <h1 className="font-bold text-2xl">Add</h1>
        </Modal> */}
          <Table></Table>
        </div>
      </LibContext>
    </>
  );
};
