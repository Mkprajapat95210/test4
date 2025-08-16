interface DailySale {
  date: string;
  itemSalesCount: number;
  earning: string;
}

const dailySales: DailySale[] = [
  { date: "Friday", itemSalesCount: 2, earning: "$5.31" },
  { date: "Saturday", itemSalesCount: 6, earning: "$30.62" },
  { date: "Sunday", itemSalesCount: 10, earning: "$100.34" },
  { date: "Monday", itemSalesCount: 1, earning: "$21.24" },
  { date: "Tuesday", itemSalesCount: 3, earning: "$32.56" },
  { date: "Wednesday", itemSalesCount: 1, earning: "$5.15" }
];

const DailySalesTable = () => {
  return (
    <div className="card common-card border shadow-none border-gray-five">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table text-body mt--24">
            <thead>
              <tr>
                <th>Date</th>
                <th>Item Sales Count</th>
                <th>Earning</th>
              </tr>
            </thead>
            <tbody>
              {dailySales.map((sale, index) => (
                <tr key={index}>
                  <td>{sale.date}</td>
                  <td>{sale.itemSalesCount}</td>
                  <td>{sale.earning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DailySalesTable;