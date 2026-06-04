"use client";
import Image from "next/image";
import Link from "next/link";
import FQAItem from "./FQAItem";
import { useState } from "react";

const FQA: { [key: string]: React.JSX.Element } = {
  "Đồ gia dụng thông minh có giao hỏa tốc 2H không?": (
    <div>
      Với khách hàng mua đồ gia dụng nội thành Hà Nội và Hồ Chí Minh, khi mua
      hàng online sẽ được giao hành trong 2 giờ nhanh chóng. Với các đơn hàng
      tỉnh và ngoại thành sẽ được CellphoneS giao hàng trong vòng 4 ngày.
    </div>
  ),
  "Bảo hành khi mua đồ gia dụng tại CellphoneS thế nào?": (
    <div>
      Các sản phẩm đồ gia dụng tại CellphoneS đảm bảo chính hãng do đó nếu có hư
      hỏng phần cứng từ nhà sản xuất sẽ được bảo hành. Tùy từng sản phẩm cũng
      như thương hiệu sẽ có thời gian bảo hành chính hãng khác nhau, từ 1 - 2
      năm.
    </div>
  ),
  "Mua đồ dùng gia dụng tại CellphoneS ưu đãi những gì?": (
    <div>
      Khi mua đồ gia dụng tại CellphoneS thì bên cạnh
      <strong> ưu đãi dành riêng cho khách hàng thành viên</strong> thì khách
      hàng còn nhận được nhiêu <strong>ưu đãi giải giá</strong> hay{" "}
      <strong>ưu đãi thanh toán từ ví điện tử, ngân hàng liên kết</strong> đầy
      giá trị.
    </div>
  ),
  "Mua đồ gia dụng ở đâu chính hãng, giá rẻ?": (
    <div>
      Một trong những địa chỉ mua đồ gia dụng chất lượng chính hãng là
      CellphoneS. Tại đây có bán nhiều sản phẩm đồ gia dụng như gia dụng nhà bếp
      hay các thiết bị gia dụng gia chình chính hãng với đa dạng sản phẩm và
      thương hiệu cho khách hàng lựa chọn.
    </div>
  ),
};

export default function Description() {
  const [isOpen, setOpen] = useState<boolean>(false);
  const [isTableContentOpen, setTableContentOpen] = useState<boolean>(false);
  return (
    <div className="flex-2">
      <div className="mb-6">
        <div
          id="content-editor"
          className="p-medium content-detail relative overflow-hidden rounded-lg bg-neutral-50 text-neutral-600"
          style={{ maxHeight: `${isOpen ? 100000 : 567}px ` }}
        >
          <div className="cps-content-introduction p-1x-small bg-pure-white mb-0 rounded-lg">
            <p style={{ textAlign: "center" }}>
              <strong>
                Quan tâm nhất hiện nay:{" "}
                <span style={{ color: "#236fa1" }}>
                  <Link
                    className="btn btn-default"
                    href="https://cellphones.com.vn/do-gia-dung/ban-ui.html"
                    style={{ color: "#236fa1" }}
                  >
                    Bàn ủi giá rẻ
                  </Link>
                </span>
              </strong>
            </p>
            <p style={{ textAlign: "justify" }}>
              Các sản phẩm <strong> đồ gia dụng</strong>&nbsp;đã và đang trở
              thành một phần không thể thiếu của nhiều gia đình Việt hiện nay
              bởi sự tiện ích mà chúng mang lại. Không chỉ đơn thuần là những
              sản phẩm gia dụng thông thường, các thiết bị gia dụng này được
              tích hợp khá nhiều tính năng tiện ích, giúp nâng cao chất lượng
              sống của bạn cùng gia đình. Tham khảo ngay bài viết dưới này để có
              cái nhìn tổng quan và cập nhật về thế giới đồ gia dụng thông minh
              bạn nhé!
            </p>
          </div>
          <div className="table-content my-small w-full">
            <div
              className="rounded-base px-medium py-1x-small flex w-full cursor-pointer items-center justify-between bg-neutral-200"
              onClick={() => setTableContentOpen((prev) => !prev)}
            >
              <span className="text-base font-medium text-neutral-800">
                Nội dung chính
              </span>
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth={0}
                viewBox="0 0 512 512"
                className="rotate-[-180deg] transition-all duration-300"
                height={16}
                width={16}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
              </svg>
            </div>
            <div
              className={`rounded-base overflow-hidden bg-neutral-200 transition-all duration-300 ${isTableContentOpen ? "mt-1x-small px-small py-1x-small max-h-[10000px] opacity-100" : "max-h-0 py-0 opacity-0"}`}
            >
              <Link
                href="#do-gia-dung-la-gi"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                1. Đồ gia dụng là gì?
              </Link>
              <Link
                href="#vi-sao-nen-su-dung-do-gia-dung"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                2. Vì sao nên sử dụng đồ gia dụng?
              </Link>
              <Link
                href="#do-gia-dung-thong-minh-la-gi"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                3. Đồ gia dụng thông minh là gì?
              </Link>
              <Link
                href="#vi-sao-nen-su-dung-do-gia-dung-thong-minh"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                4. Vì sao nên sử dụng đồ gia dụng thông minh?
              </Link>
              <Link
                href="#do-gia-dung-bep-can-thiet-trang-bi-trong-nha"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                5. Đồ gia dụng bếp cần thiết trang bị trong nhà
              </Link>
              <Link
                href="#noi-com-dien"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                5.1. Nồi cơm điện
              </Link>
              <Link
                href="#noi-chien-khong-dau-thong-minh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                5.2. Nồi chiên không dầu thông minh
              </Link>
              <Link
                href="#am-dun-nuoc-sieu-toc-thong-minh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                5.3. Ấm đun nước siêu tốc thông minh
              </Link>
              <Link
                href="#thiet-bi-dien-gia-dung-nen-trang-bi-trong-nha"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                6. Thiết bị điện gia dụng nên trang bị trong nhà
              </Link>
              <Link
                href="#may-loc-nuoc"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                6.1. Máy lọc nước
              </Link>
              <Link
                href="#tu-lanh-thong-minh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                6.2. Tủ lạnh thông minh
              </Link>
              <Link
                href="#den-thong-minh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                6.3. Đèn thông minh
              </Link>
              <Link
                href="#top-10-do-gia-dung-tai-cellphones-chat-luong-chinh-hang-ban-nen-mua"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                7. Top 10 đồ gia dụng tại CellphoneS&nbsp;chất lượng, chính hãng
                bạn nên mua
              </Link>
              <Link
                href="#cac-tieu-chi-chon-mua-thiet-bi-gia-dung-cho-gia-dinh"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                8. Các tiêu chí chọn mua thiết bị gia dụng cho gia đình
              </Link>
              <Link
                href="#nhu-cau-su-dung"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                8.1. Nhu cầu sử dụng
              </Link>
              <Link
                href="#cong-nghe-hien-dai"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                8.2. Công nghệ hiện đại
              </Link>
              <Link
                href="#tinh-an-toan-va-do-ben-bi"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                8.3. Tính an toàn và độ bền bỉ
              </Link>
              <Link
                href="#gia-thanh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                8.4. Giá thành
              </Link>
              <Link
                href="#thuong-hieu"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                8.5. Thương hiệu
              </Link>
              <Link
                href="#mot-so-luu-y-quan-trong-khi-su-dung-gia-dung"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                9. Một số lưu ý quan trọng khi sử dụng gia dụng
              </Link>
              <Link
                href="#doi-voi-gia-dung-thong-minh"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                9.1. Đối với gia dụng thông minh
              </Link>
              <Link
                href="#doi-thiet-bi-gia-dung-bep"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                9.2. Đối thiết bị gia dụng bếp
              </Link>
              <Link
                href="#doi-voi-do-dien-gia-dung-gia-dinh-khac"
                className="mt-3x-small ml-small block w-full text-base text-neutral-800 hover:underline"
              >
                9.3. Đối với đồ điện gia dụng gia đình khác
              </Link>
              <Link
                href="#mua-do-gia-dung-chinh-hang-gia-tot-tai-cua-hang-cellphones"
                className="mt-1x-small block w-full text-base text-neutral-800 hover:underline"
              >
                10. Mua đồ gia dụng chính hãng, giá tốt tại cửa hàng CellphoneS
              </Link>
            </div>
          </div>
          <div className="render-html p-1x-small bg-pure-white rounded-lg">
            <h2 style={{ scrollMargin: "120px" }} id="do-gia-dung-la-gi">
              <strong>Đồ gia dụng là gì?</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Nhắc đến đồ gia dụng là nhắc đến các đồ dùng, thiết bị hay các sản
              phẩm được sử dụng vào các mục đích phục vụ nhu cầu sinh hoạt trong
              các gia đình. Các món đồ này dùng để duy trì các hoạt động thường
              nhật của mỗi gia đình vì vậy chúng là nhúng món đồ thiết yếu và
              không thể thiếu.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Đồ gia dụng là gì?"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-1.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Số lượng đồ gia dụng trong mỗi gia đình sẽ khác nhau tùy thuộc vào
              những nhu cầu cũng như số lượng người trong gia đình là khác nhau.
              Những món đồ này cũng có sự thay đổi về nhãn hiệu, giá thành, tính
              năng theo nhu cầu và khả năng của mỗi nhà.
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="vi-sao-nen-su-dung-do-gia-dung"
            >
              <strong>Vì sao nên sử dụng đồ gia dụng?</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng được dùng cho nhưng mục đích thường nhật và nó là
              những vật dụng không thể thiếu trong cuộc sống hàng ngày. Chính
              điều này là lý do để mỗi gia đình cần sử dụng đồ gia dụng. Bên
              cạnh đó, những món đồ này còn cần thiết bởi:
            </p>
            <p style={{ textAlign: "justify" }}>
              - Tùy vào các món đồ khác nhau, nhu cầu khác nhau của con người
              được đáp ứng từ đó thỏa mãn các hoạt động sống hàng ngày.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Vì sao nên sử dụng đồ gia dụng?"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-2.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              - Đồ gia dụng giúp cuộc sống tiện nghi hơn, hiện đại và thoải mái
              hơn
              <br />- Là món đồ nội thất không chỉ thỏa mãn nhu cầu sinh hoạt mà
              còn đảm bảo về mặt thẩm mỹ mang đến không gian đẹp và hiện đại
              hơn.
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="do-gia-dung-thong-minh-la-gi"
            >
              <strong> Đồ gia dụng thông minh là gì?</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng thông minh là các thiết bị có thể kết nối Internet, tự
              hoạt động hoặc có thể được điều khiển, quản lý bằng cách sử dụng
              các ứng dụng trên điện thoại, máy tính. Những sản phẩm đồ gia dụng
              thông minh này bao gồm các thiết bị như: máy giặt, tủ lạnh, máy
              lọc không khí, robot hút bụi, nồi chiên dầu…
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Đồ gia dụng thông minh là gì"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-1.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Hầu hết các đồ điện tử gia dụng này đều được trang bị tính năng
              Wifi và cảm biến thông minh. Nhờ vậy mà bạn có thể dễ dàng giám
              sát và quản lý thiết bị của mình thông qua điện thoại và các thiết
              bị động khác của mình.&nbsp;
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="vi-sao-nen-su-dung-do-gia-dung-thong-minh"
            >
              <strong> Vì sao nên sử dụng đồ gia dụng thông minh?</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Sử dụng đồ gia dụng thông minh mang tới cho người sử dụng nhiều ưu
              điểm vượt trội hơn hẳn so với các sản phẩm gia dụng thông thường.
              Do đó, sở hữu thiết bị gia dụng thông minh trong nhà sẽ là lựa
              chọn không chỉ cho phong cách sống hiện đại mà còn đem tới cho bạn
              khá nhiều trải nghiệm thực sự mới mẻ.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              Đầu tiên, các đồ điện tử gia dụng{" "}
              <strong> giúp tiếp cận và phân tích các dữ liệu</strong> về hoạt
              động sử dụng. Từ đó, nó cung cấp các khuyến nghị, gợi ý hoặc tùy
              chỉnh cài đặt để tiết kiệm năng lượng và chi phí cho người dùng.
            </p>
            <p style={{ textAlign: "justify" }}>
              Đồng thời, thiết bị gia dụng thông minh còn{" "}
              <strong> giúp tiết kiệm được nhiều thời gian và công sức</strong>{" "}
              trong việc quản lý các công việc như nấu ăn, vệ sinh, lọc không
              khí, lọc nước…
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Vì sao nên sử dụng đồ gia dụng thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-2.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Ngoài ra, các sản phẩm này còn giúp{" "}
              <strong> nâng cao tính an toàn</strong> với các tính năng cảm biến
              hiện đại. Nhờ vậy mà nó có thể phát hiện và thông báo sớm các sự
              cố và nguy hiểm cho người dùng để có thể xử lý và đưa ra các biện
              pháp ngăn chặn kịp thời.
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="do-gia-dung-bep-can-thiet-trang-bi-trong-nha"
            >
              <strong>Đồ gia dụng bếp cần thiết trang bị trong nhà</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Với sự phát triển của công nghệ trong thời gian gần đây, đồ gia
              dụng thông minh đang trở nên cực kỳ phổ biến và được sử dụng rộng
              rãi trong không gian sống của mọi gia đình. Những sản phẩm thông
              minh này không chỉ mang lại cho người dùng sự tiện ích mà còn giúp
              tăng cường tính an toàn, giảm chi phí và tiết kiệm thời gian
              hơn.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              Dưới này là một số sản phẩm gia dụng nhà bếp mà bạn có thể tham
              khảo thêm để trang bị cho ngôi nhà của mình nhé!
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="noi-com-dien">
              <strong>Nồi cơm điện</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Cuộc sống dần hiện đại đánh dấu bằng việc đồ điện dần thay thế các
              món đồ truyền thống và Nồi cơm điện chính là sản phẩm tiên phong
              cho sự thay đổi này. Hiện nay, người người nhà nhà đều đang sử
              dụng nồi cơm điện. Các sản phẩm này không chỉ giúp giảm thiểu sức
              lao động mà còn hạn chế những rủi ro của phương pháp nấu cơm
              truyền thống từ đó mang đến thành phẩm thơm ngon và giàu dinh
              dưỡng.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Một số đồ gia dụng thông minh nên trang bị trong nhà"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-3.jpg"
              /> */}
            </p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="noi-chien-khong-dau-thong-minh"
            >
              <strong>Nồi chiên không dầu thông minh</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Đề cập tới các thiết bị gia dụng bếp hiện đại thì không thể không
              nhắc tới nồi chiên không dầu thông minh. Sản phẩm gia dụng này
              mang tới cho người dùng một chế độ ăn uống lành mạnh hơn khi nó hỗ
              trợ làm chín thực phẩm mà không cần dùng tới dầu mỡ. Đồng thời, nó
              cũng giúp giữ lại các chất dinh dưỡng của thực phẩm, giảm lượng
              dầu trong chế độ ăn uống của mỗi người.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Nồi chiên không dầu thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-4.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Trong đó{" "}
              <Link
                href="https://cellphones.com.vn/do-gia-dung/noi-chien-khong-dau.html"
                title="nồi chiê không dầu"
                target="_blank"
              >
                <strong>nồi chiên không dầu</strong>
              </Link>{" "}
              thông minh sở hữu khá nhiều cải tiến so với các thế hệ tiền nhiệm
              bao gồm chức năng điều chỉnh nhiệt độ, thời gian chế biến, tiết
              kiệm năng lượng. Ngoài ra, thiết bị cũng khá dễ dàng vệ sinh sau
              khi sử dụng mà không gây mùi khó chịu.
            </p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="am-dun-nuoc-sieu-toc-thong-minh"
            >
              <strong>Ấm đun nước siêu tốc thông minh</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Ấm đun nước siêu tốc thông minh là một sản phẩm gia dụng bếp tiện
              ích với kiểu dáng mới mẻ cùng nhiều tính năng hiện đại. Với khả
              năng đun nước nhanh chóng, thiết bị gia dụng này giúp người dùng
              tiết kiệm được khá nhiều thời gian và năng lượng so với các ấm đun
              nước siêu tốc truyền thống.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              Dòng ấm đun nước siêu tốc thế hệ mới này được tích hợp nhiều tính
              năng thông minh như bảo vệ quá nhiệt, điều chỉnh nhiệt độ và điều
              khiển từ xa, giúp người dùng dễ dàng hơn trong các thao tác điều
              khiển.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Ấm đun nước siêu tốc thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-5.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Ở một số phiên bản đặc biệt, ấm đun nước thông minh còn được trang
              bị bộ lọc sinh học giúp loại bỏ các chất ô nhiễm trong nước, đảm
              bảo mang lại cho người dùng một nguồn nước sạch và trong
              trẻo.&nbsp;
            </p>
            <h2
              id="thiet-bi-dien-gia-dung-nen-trang-bi-trong-nha"
              style={{ scrollMargin: "120px" }}
            >
              <strong>Thiết bị điện gia dụng nên trang bị trong nhà</strong>
            </h2>
            <p>
              Các thiết bị điện gia dụng sử dụng trong nhà góp phần giúp cuộc
              sống trong gia đình bạn tiện lợi hơn, an toàn hơn.
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="may-loc-nuoc">
              <strong>Máy lọc nước</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Một thiết bị gia dụng được khá nhiều gia đình tin dùng gần đây
              chính là máy lọc nước. Các sản phẩm này giúp nâng cao chất lượng
              nguồn nước trong gia đình. Việc thanh lọc nguồn nước vừa giúp gia
              đình có nguồn nước sạch sử dụng vừa đảm bảo khoáng chất có lợi cho
              sức khỏe trong nguồn nước.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt=" Máy lọc nước"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-6.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Bên cạnh đó sử dụng máy lọc nước còn tiết kiệm thời gian, công sức
              và bảo vệ tài nguyên, môi trường. Điều này tạo nên thế mạnh để
              thiết bị máy lọc nước trở thành sản phẩm cần thiết của mọi gia
              đình.
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="tu-lanh-thong-minh">
              <strong> Tủ lạnh thông minh</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Tủ lạnh thông minh là sản phẩm gia dụng hiện đại được trang bị các
              công nghệ tiên tiến nhằm mang tới sự tiện lợi và tối đa hoá trong
              khâu bảo quản rau củ, thực phẩm của người dùng. Với khả năng giám
              sát nhiệt độ và cấu hình lưu trữ, tủ lạnh thông minh giúp bạn dễ
              dàng quản lý được lượng thực phẩm, nước uống và chất bảo quản
              trong tủ lạnh.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Tủ lạnh thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-3.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Đồng thời, thiết bị cũng cung cấp các khuyến nghị và lời khuyên để
              bạn tiết kiệm năng lượng và giảm thiểu lãng phí thực phẩm. Hơn
              nữa, các tính năng điều hoà không khí và lọc không khí cũng sẽ có
              mặt trên dòng sản phẩm này. Nhờ vậy mà thực phẩm bạn lưu trữ trong
              tủ lạnh sẽ luôn giữ được độ tươi ngon và không bị tổn hại hay ô
              nhiễm gì.
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="den-thong-minh">
              <strong> Đèn thông minh</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Khác với các dòng đèn thông thường, đèn thông minh sở hữu khá
              nhiều tính năng tiện ích. Ưu điểm của đèn thông minh là đem lại
              tính tiện nghi và cho phép người dùng tuỳ chỉnh lý tưởng về độ
              sáng, màu sắc đèn sao cho thực sự phù hợp với mỗi không gian sử
              dụng.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              Với công nghệ tiên tiến, đèn thông minh còn được trang bị cảm biến
              độ sáng và kiểm soát ánh sáng tự động. Các tính năng này giúp tối
              ưu hoá việc sử dụng ánh sáng, tiết kiệm điện năng và giảm tác động
              đến môi trường.&nbsp;
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Đèn thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-6.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              Ngoài khả năng kiểm soát ánh sáng, đèn thông minh còn mang tới cho
              bạn nhiều lợi ích cho sức khỏe và trí tuệ của con người. Chúng
              giúp cơ thể giảm áp lực, cải thiện độ tập trung và tăng tối đa
              hiệu suất làm việc.
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="top-10-do-gia-dung-tai-cellphones-chat-luong-chinh-hang-ban-nen-mua"
            >
              <strong>Top 10 đồ gia dụng tại CellphoneS&nbsp;</strong>
              <strong>chất lượng, chính hãng bạn nên mua</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng thông minh đã trở nên quen thuộc và trở thành 1 phần
              quan trọng trong mọi ngôi nhà. Khi lựa chọn cho mình sản phẩm, bạn
              có thể gặp khó khăn vì lăn tăn phần chất lượng hay giá cả có thực
              sự tốt. Khi đến CellphoneS, bạn hoàn toàn an tâm bởi thiết bị phân
              phối chính hãng, rõ ràng nguồn gốc xuất xứ, giá ưu đãi và bảo hành
              đầy đủ. Khách hàng có thể tham khảo một số đồ gia dụng bếp, thiết
              bị điện gia dụng sau đây!
            </p>
            <ul
              style={{
                paddingLeft: "1.5em",
                lineHeight: "2",
                textAlign: "justify",
              }}
            >
              <li style={{ listStyle: "disc", textAlign: "justify" }}>
                Nồi chiên không dầu
              </li>
              <li style={{ listStyle: "disc" }}>Lò nướng</li>
              <li style={{ listStyle: "disc" }}>Nồi cơm điện</li>
              <li style={{ listStyle: "disc" }}>Ấm siêu tốc</li>
              <li style={{ listStyle: "disc" }}>Robot hút bụi</li>
              <li style={{ listStyle: "disc" }}>Máy hút bụi cầm tay</li>
              <li style={{ listStyle: "disc" }}>Máy lọc nước</li>
              <li style={{ listStyle: "disc" }}>Quạt</li>
              <li style={{ listStyle: "disc" }}>Máy lọc không khí</li>
              <li style={{ listStyle: "disc" }}>Máy tăm nước</li>
            </ul>
            <h2
              style={{ scrollMargin: "120px" }}
              id="cac-tieu-chi-chon-mua-thiet-bi-gia-dung-cho-gia-dinh"
            >
              <strong>
                {" "}
                Các tiêu chí chọn mua thiết bị gia dụng cho gia đình
              </strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng thông minh đang ngày càng trở nên phổ biến và được ưa
              chuộng bởi tính tiện dụng và tiết kiệm chi phí mà chúng mang lại.
              Tuy nhiên, việc lựa chọn đúng đồ gia dụng thông minh cũng cần phải
              tuân thủ một số tiêu chí nhất định để đảm bảo rằng chúng phù hợp
              với nhu cầu sử dụng của bạn và gia đình. Một số tiêu chí chọn mua
              đồ gia dụng thông minh như sau:
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="nhu-cau-su-dung">
              <strong>Nhu cầu sử dụng</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Mỗi gia đình sẽ có nhu cầu sử dụng các thiết bị đồ gia dụng khác
              nhau vậy nên việc lựa chọn những món đồ gia dụng sẽ phụ thuộc vào
              nhu cầu của từng người và từng gia đình. Bên cạnh đó nhu cầu khác
              nhau sẽ quyết định các tính năng khác nhau có trên sản phẩm. Nên
              chọn những sản phẩm phù hợp với nhu cầu sử dụng để mang đến những
              trải nghiệm tốt nhất.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Các tiêu chí chọn mua đồ gia dụng thông minh cho gia đình"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-9.jpg"
              /> */}
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="cong-nghe-hien-dai">
              <strong> Công nghệ hiện đại</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng thông minh nên sở hữu các tính năng hiện đại để đáp
              ứng được mọi nhu cầu sử dụng của gia đình bạn. Do đó, bạn nên chọn
              các dòng sản phẩm có tính năng đa dạng và có khả năng kết nối với
              các thiết bị thông minh khác.
            </p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="tinh-an-toan-va-do-ben-bi"
            >
              <strong> Tính an toàn và độ bền bỉ</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Các sản phẩm gia dụng thông minh cần tuyệt đối đảm bảo an toàn cho
              bạn và gia đình trong quá trình sử dụng. Các dòng thiết bị này nên
              có độ bền cao và đảm bảo về mặt chất lượng để có thể ổn định hoạt
              động trong thời gian dài.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Các tiêu chí chọn mua đồ gia dụng thông minh"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/do-gia-dung-7.jpg"
              /> */}
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="gia-thanh">
              <strong> Giá thành</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Tùy theo khả năng chi trả của mình mà bạn nên lựa chọn sản phẩm
              gia dụng thông minh phù hợp nhất. Tuy nhiên thì bạn cũng không nên
              chú ý tới tính năng và chất lượng của thiết bị gia dụng ấy, tránh
              tình trạng tiền nào của nấy.
            </p>
            <h3 style={{ scrollMargin: "120px" }} id="thuong-hieu">
              <strong> Thương hiệu</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Lựa chọn đồ gia dụng thông minh từ những thương hiệu nổi tiếng sẽ
              giúp bạn yên tâm hơn về chất lượng sản phẩm và dịch vụ hỗ trợ sau
              bán hàng.
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="mot-so-luu-y-quan-trong-khi-su-dung-gia-dung"
            >
              <strong>Một số lưu ý quan trọng khi sử dụng gia dụng</strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng là những món đồ được sử dụng thường nhật tại các gia
              đình vậy nên nhiều người cho rằng không có quá nhiều lưu ý khi sử
              dụng các sản phẩm này. Trên thực tế, đồ gia dụng hay đồ gia dụng
              thông minh vẫn có những lưu ý quan trọng khi sử dụng để giúp sản
              phẩm bền hơn và hành trình sử dụng chúng được mượt mà, trơn chu và
              mang lại những trải nghiệm tốt hơn.
            </p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="doi-voi-gia-dung-thong-minh"
            >
              <strong>Đối với gia dụng thông minh</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Đồ gia dụng thông minh là những thiết bị công nghệ phụ vụ trong
              gia đình được cải tiến thêm nhiều tính năng mới mẻ. Điều này sẽ
              giúp chúng phục vụ nhu cầu của gia đình được tốt hơn và mang đến
              cuộc sống tiện nghi hơn. Khi dùng đồ gia dụng thông minh cần lưu
              ý:
            </p>
            <p style={{ textAlign: "justify" }}>
              - Luôn sử dụng đồ chính hãng được đảm bảo về chất lượng, quy trình
              sản xuất và đầu ra của sản phẩm.
            </p>
            <p style={{ textAlign: "justify" }}>
              - Đặt đồ dùng ở những vị trí phù hợp, thông thoáng hạn chế để nơi
              ẩm mốc dễ gây ra chập cháy.
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Một số lưu ý quan trọng khi sử dụng gia dụng thông minh, gia dụng bếp"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-10.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              - Quan tâm đến nguồn điện phù hợp với thiết bị để đảm bảo hoạt
              động của thiết bị
            </p>
            <p style={{ textAlign: "justify" }}>
              - Cần trang bị thêm các biện pháp phòng ngừa cháy nổ, chập điện
              như Atomat chống giật
            </p>
            <p style={{ textAlign: "justify" }}>
              - Mua sản phẩm ở các cửa hàng uy tín đảm bảo chất lượng.
              <br />-
            </p>
            <p style={{ textAlign: "justify" }}>….</p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="doi-thiet-bi-gia-dung-bep"
            >
              <strong>Đối thiết bị gia dụng bếp</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Gia dụng bếp được sử dụng thường xuyên ở nhiệt độ cao nên có nhiều
              khả năng dẫn đến cháy nổ và hỏng hóc. Chính vì vậy người dùng cần
              lưu ý những điểm sau để giữ cho đồ gia dụng nhà bếp được bền hơn:
            </p>
            <p style={{ textAlign: "justify" }}>
              - Sử dụng các đồ gia dụng chính hãng có khả năng chịu nhiệt tốt
            </p>
            <p style={{ textAlign: "justify" }}>
              - Mua đồ gia dụng tại các địa điểm uy tín đảm bảo chính hãng và có
              chế độ hậu mãi tốt.
            </p>
            <p style={{ textAlign: "justify" }}>
              - Xác định khả năng chịu nhiệt và chống nước của đồ gia dụng
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Một số lưu ý quan trọng khi sử dụng gia dụng thông minh, gia dụng bếp"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-11.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              - Luôn đảm bảo tắt bếp hay các đồ gia dụng dùng để nấu nướng trước
              khi rời khỏi gian bếp
            </p>
            <p style={{ textAlign: "justify" }}>
              - Hạn chế vừa nấu nướng vừa làm các việc khác để tránh cháy nổ
              <br />- ….
            </p>
            <h3
              style={{ scrollMargin: "120px" }}
              id="doi-voi-do-dien-gia-dung-gia-dinh-khac"
            >
              <strong>Đối với đồ điện gia dụng gia đình khác</strong>
            </h3>
            <p style={{ textAlign: "justify" }}>
              Những món đồ gia dụng khác sẽ ít gặp các vấn đề liên quan đến
              nguồn điện, lửa hay chập cháy hơn. Dẫu vậy vẫn có những lưu ý nhất
              định để đảm bảo những sản phẩm này có độ bền tốt nhất như:
            </p>
            <p style={{ textAlign: "justify" }}>
              - Lựa chọn đồ gia dụng kỹ càng trước khi mua hàng để đảm bảo chất
              lượng sản phẩm
            </p>
            <p style={{ textAlign: "justify" }}>
              {/* <Image
                alt="Đối với đồ gia dụng gia đình khác"
                src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Do-gia-dung/Do-gia-dung-12.jpg"
              /> */}
            </p>
            <p style={{ textAlign: "justify" }}>
              - Ưu tiên lựa chọn những sản phẩm có hiệu suất phù hợp với nhu cầu
              <br />- Kiểm tra trước sản phẩm trước khi thực sự mua hàng
              <br />- ..
            </p>
            <h2
              style={{ scrollMargin: "120px" }}
              id="mua-do-gia-dung-chinh-hang-gia-tot-tai-cua-hang-cellphones"
            >
              <strong>
                {" "}
                Mua đồ gia dụng chính hãng, giá tốt tại cửa hàng CellphoneS
              </strong>
            </h2>
            <p style={{ textAlign: "justify" }}>
              Các sản phẩm đồ gia dụng thông minh, chính hãng đang được phân
              phối tại cửa hàng CellphoneS với mức giá siêu hấp dẫn. Tại đây,
              bạn có thể tìm thấy đầy đủ các phân khúc đồ gia dụng thông minh từ
              nhiều thương hiệu khác nhau trên thế giới.
            </p>
            <p style={{ textAlign: "justify" }}>
              Chưa hết, CellphoneS còn cam kết mang lại trải nghiệm mua hàng
              tuyệt vời cho quý khách hàng với đội ngũ nhân viên chuyên nghiệp
              cùng chính sách bảo hành và hỗ trợ sau bán hàng chu đáo. Kết nối
              ngay tới CellphoneS qua số điện thoại 1800 2097 để được tư vấn và
              hỗ trợ chọn mua đồ gia dụng thông minh ngay bạn nhé!
            </p>
            <p style={{ textAlign: "justify" }}>
              Đặc biệt, sản phẩm{" "}
              <Link
                href="https://cellphones.com.vn/sim-3g-4g-nghe-goi.html"
                target="_blank"
              >
                <strong>SIM 4G</strong>
              </Link>{" "}
              đang được bán với giá rẻ bất ngờ, cung cấp SIM chính chủ tại cửa
              hàng CellphoneS. Tốc độ truy cập ổn định, được khách hàng tin dùng
              trong suốt thời gian vừa qua.
            </p>
          </div>
          <div
            className="absolute bottom-0 left-0 flex w-full justify-center pt-[50px]"
            style={{
              background:
                "linear-gradient(180deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, .91) 50%, #fff 55%)",
            }}
            translate="yes"
          >
            {!isOpen && (
              <div
                onClick={() => setOpen(true)}
                className="show-more-btn m-small gap-1x-small rounded-bl-small rounded-br-small bg-pure-white mt-0 flex h-[34px] w-full max-w-[335px] cursor-pointer items-center justify-center text-base text-blue-500 hover:text-blue-400"
              >
                Xem thêm
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  height={14}
                  width={14}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <p className="text-md mb-2.5 font-bold sm:text-xl">
          Câu hỏi thường gặp
        </p>
        <div className="space-y-2">
          {Object.entries(FQA).map(([question, answer]) => (
            <FQAItem key={question} question={question} answer={answer} />
          ))}
        </div>
      </div>
    </div>
  );
}
