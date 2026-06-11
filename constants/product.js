//Các loại sản phẩm SIM_DATA: Sim data, DATA_SELLOUT: Sim data bán đứt, DATA_CALL: Sim data nghe gọi. WIFI_POCKET: home wifi/pocket
export const product = [
  {
    index: 1,
    name: "Sim Data cước tháng", //tên hiển thị đầu tiên
    type_name: "Sim data", // tên hiển thị dưới ảnh
    type: "SIM_DATA", //Loại sản phẩm
    sim_network: "SOFBANK", //Loại sản phẩm
    tag: "sim-data, softbank, cuoc-thang",
    image_url: "/img/product/vt-50.png",
    description: "description_product_1", //mô tả
    condition: "condition_product_1", // điều kiện,
    listData: [
      {
        data: "30GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5150", // giá
        fee_month: "2300", // cước tháng
      },
      {
        data: "50GB", //dung lượng
        promotion: "", // khuyến mại
        price: "6400", // giá
        fee_month: "2800", // cước tháng
      },
      {
        data: "100GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5000", // giá
        fee_month: "3500", // cước tháng
      },
      {
        data: "3.3GB/ngày", //dung lượng
        promotion: "", // khuyến mại
        price: "5500", // giá
        fee_month: "2980", // cước tháng
      },
      {
        data: "300GB", //dung lượng
        promotion: "", // khuyến mại
        price: "7600", // giá
        fee_month: "5200", // cước tháng
      },
    ],
  },
  {
    index: 2,
    name: "Sim Data cước tháng", //tên hiển thị đầu tiên
    type_name: "Sim data bán đứt", // tên hiển thị dưới ảnh
    type: "SIM_DATA", //Loại sản phẩm
    sim_network: "DOCOMO", //Loại sản phẩm
    tag: "sim-data, docomo, cuoc-thang",
    image_url: "/img/product/vt-51.png",
    description: "description_product_2", //mô tả
    condition: "condition_product_2", // điều kiện,
    listData: [
      {
        data: "30GB", //dung lượng
        promotion: "", // khuyến mại
        price: "3500", // giá
        fee_month: "2600", // cước tháng
      },
    ],
  },
  {
    index: 10,
    name: "Sim Data cước tháng", //tên hiển thị đầu tiên
    type_name: "Sim data bán đứt", // tên hiển thị dưới ảnh
    type: "SIM_DATA", //Loại sản phẩm
    sim_network: "RAKUTEN", //Loại sản phẩm
    tag: "sim-data, rakuten, cuoc-thang",
    image_url: "/img/product/rakuten.png",
    description: "description_product_10", //mô tả
    condition: "condition_product_10", // điều kiện,
    listData: [
      {
        data: "300GB", //dung lượng
        promotion: "", // khuyến mại
        price: "7600", // giá
        fee_month: "4500", // cước tháng
      },
    ],
  },
  {
    index: 3,
    name: "Sim Data bán đứt", //tên hiển thị đầu tiên
    type_name: "Sim data", // tên hiển thị dưới ảnh
    type: "DATA_SELLOUT", //Loại sản phẩm
    sim_network: "DOCOMO", //Loại sản phẩm
    tag: "sim-data, docomo, ban-dut",
    image_url: "/img/product/vt-49.png",
    description: "description_product_3", //mô tả
    condition: "condition_product_3", // điều kiện,
    listData: [
      {
        data: "1GB", //dung lượng
        promotion: "", // khuyến mại
        price: "3600", // giá
        fee_month: "", // cước tháng
      },
      {
        data: "3GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5500", // giá
        fee_month: "", // cước tháng
      },
    ],
  },
  {
    index: 4,
    name: "Sim Data bán đứt", //tên hiển thị đầu tiên
    type_name: "Sim Data bán đứt", // tên hiển thị dưới ảnh
    type: "DATA_SELLOUT", //Loại sản phẩm
    sim_network: "SOFTBANK", //Loại sản phẩm
    tag: "sim-data, softbank, ban-dut",
    image_url: "/img/product/vt-48.png",
    description: "description_product_4", //mô tả
    condition: "condition_product_4", // điều kiện,
    listData: [
      {
        data: "5GB", //dung lượng
        promotion: "", // khuyến mại
        price: "7500", // giá
        fee_month: "", // cước tháng
      },
      {
        data: "10GB", //dung lượng
        promotion: "", // khuyến mại
        price: "13000", // giá
        fee_month: "", // cước tháng
      },
    ],
  },
  {
    index: 5,
    name: "Sim Data - Nghe gọi", //tên hiển thị đầu tiên
    type_name: "Sim data nghe gọi", // tên hiển thị dưới ảnh
    type: "DATA_CALL", //Loại sản phẩm
    tag: "sim-data-call, docomo, nghe-goi",
    sim_network: "DOCOMO", //Loại sản phẩm
    image_url: "/img/product/vt-53.png",
    description: "description_product_5", //mô tả
    condition: "condition_product_5", // điều kiện,
    listData: [
      {
        data: "1GB", //dung lượng
        promotion: "", // khuyến mại
        price: "4170", // giá
        fee_month: "980", // cước tháng
      },
      {
        data: "3GB", //dung lượng
        promotion: "", // khuyến mại
        price: "4647", // giá
        fee_month: "1380", // cước tháng
      },
      {
        data: "5GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5005", // giá
        fee_month: "1680", // cước tháng
      },
      {
        data: "7GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5363", // giá
        fee_month: "1980", // cước tháng
      },
      {
        data: "10GB", //dung lượng
        promotion: "", // khuyến mại
        price: "5960", // giá
        fee_month: "2480", // cước tháng
      },
      {
        data: "25GB", //dung lượng
        promotion: "", // khuyến mại
        price: "6557", // giá
        fee_month: "2980", // cước tháng
      },
    ],
  },
  {
    index: 6,
    name: "Pocket Wifi", //tên hiển thị đầu tiên
    type_name: "Home Wifi/ Pocket Wifi", // tên hiển thị dưới ảnh
    type: "WIFI_POCKET", //Loại sản phẩm
    sim_network: "SOFTBANK", //Loại sản phẩm
    tag: "pocket-wifi, softbank, jt201, data-gioi-han",
    image_url: "/img/product/vt-65.png",
    description: "description_product_6", //mô tả
    condition: "condition_product_6", // điều kiện,
    listData: [
      {
        data: "30GB", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "2300", // cước tháng
      },
      {
        data: "50GB", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "2800", // cước tháng
      },
      {
        data: "100GB", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "3500", // cước tháng
      },
      {
        data: "3.3GB/ngày", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "2980", // cước tháng
      },
    ],
  },
  {
    index: 7,
    name: "Pocket Wifi", //tên hiển thị đầu tiên
    type_name: "Home Wifi/ Pocket Wifi", // tên hiển thị dưới ảnh
    type: "WIFI_POCKET", //Loại sản phẩm
    sim_network: "DOCOMO", //Loại sản phẩm
    tag: "pocket-wifi, docomo, jt201, data-gioi-han",
    image_url: "/img/product/vt-66.png",
    description: "description_product_7", //mô tả
    condition: "condition_product_7", // điều kiện,
    listData: [
      {
        data: "30GB", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "2600", // cước tháng
      },
    ],
  },
  {
    index: 8,
    name: "Pocket Wifi AU Full dung lượng", //tên hiển thị đầu tiên
    type_name: "Home Wifi/ Pocket Wifi", // tên hiển thị dưới ảnh
    type: "WIFI_POCKET", //Loại sản phẩm
    type_device:"DEVICE",
    tag: "pocket-wifi, au, x11, 5g, data-khong-gioi-han",
    image_url: "/img/product/x11.png",
    description: "description_product_8", //mô tả
    condition: "condition_product_8", // điều kiện,
    listData: [
      {
        data: "X11", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4080", // cước tháng
        image_url: "/img/product/x11.png",
      },
      {
        data: "JT301", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4080", // cước tháng
        image_url: "/img/product/vt-67.png",
      },
      {
        data: "Galaxy", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4480", // cước tháng
        image_url: "/img/product/galaxy.png",
      },
    ],
  },
  {
    index: 9,
    name: "Home Wifi AU Full dung lượng", //tên hiển thị đầu tiên
    type_name: "Home Wifi/ Pocket Wifi", // tên hiển thị dưới ảnh
    type: "WIFI_POCKET", //Loại sản phẩm
    type_device:"DEVICE",
    tag: "home-wifi, au, l11, 5g, data-khong-gioi-han",
    image_url: "/img/product/l11.png",
    description: "description_product_9", //mô tả
    condition: "condition_product_9", // điều kiện,
    listData: [
      {
        data: "L11", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4480", // cước tháng
        image_url: "/img/product/l11.png",
      },
      {
        data: "L12", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4480", // cước tháng
        image_url: "/img/product/l12.png",
      },
      {
        data: "L13", //dung lượng
        promotion: "", // khuyến mại
        price: "", // giá
        fee_month: "4480", // cước tháng
        image_url: "/img/product/l13.png",
      },
    ],
  },
];
