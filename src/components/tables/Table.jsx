import { twMerge } from "tailwind-merge";

export const Table = ({ isRead = true }) => {
  return (
    <table className="w-full border border-green-800">
      <thead>
        <tr>
          <th className="border border-green-800">Ten</th>
          <th className="border border-green-800">Tac gia</th>
          <th className="border border-green-800">The loai</th>
          <th className="border border-green-800">Nam xuat ban</th>
          <th className="border border-green-800">Trang thai doc</th>
        </tr>
      </thead>
      <tbody>
        <tr className="text-center">
          <td className="border border-green-800">maicorap</td>
          <td className="border border-green-800">dunno</td>
          <td className="border border-green-800">game</td>
          <td className="border border-green-800">2025</td>
          <td className="border border-green-800">
            <span
              className={twMerge(
                "bg-green-300 px-3 rounded-[6px]",
                !isRead & "bg-red-300"
              )}
            >
              {isRead ? "goi" : "chua"}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
