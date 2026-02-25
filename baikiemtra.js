let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];

const orderReports = orders.map((order, index) => {
  return `${order} mang về ${revenues[index]} USD`;
});
console.log(orderReports);

const totalRevenue = revenues.reduce((total, revenue) => {
  if (revenue > 0) {
    return total + revenue;
    } else {
    return total;
  }
}, 0);
console.log("tổng doanh thu của các đơn hàng hợp lệ: ", totalRevenue);
