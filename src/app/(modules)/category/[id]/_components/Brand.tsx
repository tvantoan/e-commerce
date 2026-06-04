import Image from "next/image";
import Link from "next/link";
export default function Brand() {
  return (
    <div className="block-filter-brands">
      <div className="brands__content">
        <div className="list-brand">
          <Link
            href="https://cellphones.com.vn/nha-thong-minh/may-hut-bui/robot-hut-bui/robot-hut-bui-xiaomi.html"
            target="_self"
            className="list-brand__item type-overflow button__link"
          >
            <Image
              src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:30/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/XIAOMI-new-240x50.png"
              height={50}
              width={240}
              alt="Xiaomi"
              loading="lazy"
              className="filter-brand__img"
            />{" "}
            <span></span>
          </Link>
        </div>
      </div>{" "}
      <div id="modalListBrandCate" className="modal">
        <div className="modal-background"></div>{" "}
        <div className="modal-card">
          <header className="modal-card-head">
            <p className="modal-card-title">Chọn thương hiệu</p>{" "}
            <button aria-label="close" className="delete"></button>
          </header>{" "}
          <section className="modal-card-body">
            <div className="list-brand">
              <Link
                href="https://cellphones.com.vn/nha-thong-minh/may-hut-bui/robot-hut-bui/robot-hut-bui-xiaomi.html"
                target="_self"
                className="list-brand__item desktop button__link"
              >
                <Image
                  src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:30/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/XIAOMI-new-240x50.png"
                  height={50}
                  width={240}
                  alt="Xiaomi"
                  loading="lazy"
                  className="filter-brand__img"
                />{" "}
                <div></div>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
