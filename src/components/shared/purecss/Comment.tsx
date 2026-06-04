import Image from "next/image";

export default function Comment() {
  return (
    <div
      id="block-comment-cps"
      product-id={121080}
      className="comment-container"
      data-v-0da19d40=""
    >
      <div className="comment-form" data-v-0da19d40="">
        <p id="total_comment" className="comment-form-title" data-v-0da19d40="">
          {" "}
          Hỏi và đáp
        </p>{" "}
        <div className="comment-form-content" data-v-0da19d40="">
          <Image
            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:160:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/ant-hello-2025.png"
            width={160}
            height={160}
            alt="cps ant icon"
            className="cps-ant-cmt"
            data-v-0da19d40=""
          />{" "}
          <div className="question" data-v-41878334="" data-v-0da19d40="">
            <div className="is-flex is-align-items-center" data-v-41878334="">
              <p className="question-title" data-v-41878334="">
                Hãy đặt câu hỏi cho chúng tôi
              </p>
            </div>{" "}
            <p className="question-content" data-v-41878334="">
              CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi
              sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau.
              <br />
              Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để
              nhận được cập nhật mới nhất!
            </p>{" "}
            <div className="textarea-wrapper" data-v-41878334="">
              <div className="textarea-comment">
                <textarea
                  id=""
                  placeholder="Viết câu hỏi của bạn tại đây"
                  className="textarea"
                ></textarea>{" "}
                <button className="button button__cmt-send">
                  Gửi câu hỏi
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon-paper-plane"
                  >
                    <path
                      d="M10 14L21 3"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M21.0001 3L14.5001 21C14.4562 21.0957 14.3858 21.1769 14.2971 21.2338C14.2085 21.2906 14.1054 21.3209 14.0001 21.3209C13.8948 21.3209 13.7917 21.2906 13.703 21.2338C13.6144 21.1769 13.5439 21.0957 13.5001 21L10.0001 14L3.00007 10.5C2.90433 10.4561 2.8232 10.3857 2.76632 10.2971C2.70944 10.2084 2.6792 10.1053 2.6792 10C2.6792 9.89468 2.70944 9.79158 2.76632 9.70295C2.8232 9.61431 2.90433 9.54387 3.00007 9.5L21.0001 3Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      <div data-v-0da19d40="" className="block-comment__box-list-comment">
        <p style={{ opacity: "0", height: "0px" }}>
          CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm
          sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để
          được cập nhật mới nhất.
        </p>{" "}
        <div id="page_comment_list" className="list-comment">
          {/* {ratings.map((rating: RatingType, index: number) => {
            return (
              <div key={index} className="item-comment">
                <div className="item-comment__box-cmt">
                  <div className="box-cmt__box-info">
                    <div className="box-info">
                      <div className="box-info__avatar">
                        <span>T</span>
                      </div>{" "}
                      <p className="box-info__name"> Nguyễn</p>
                    </div>{" "}
                    <div className="box-time-cmt">
                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={12}
                          height={12}
                          viewBox="0 0 12 12"
                        >
                          <path
                            id="clock"
                            d="M7.72,8.78,5.25,6.31V3h1.5v2.69L8.78,7.72ZM6,0a6,6,0,1,0,6,6A6,6,0,0,0,6,0ZM6,10.5A4.5,4.5,0,1,1,10.5,6,4.5,4.5,0,0,1,6,10.5Z"
                            fill="#707070"
                          ></path>
                        </svg>
                      </div>
                      &nbsp;{rating.date}
                    </div>
                  </div>{" "}
                  <div className="box-cmt__box-question">
                    <div className="content">
                      <p>{rating.comment}</p> Điểm đánh giá độ hài lòng:
                      <span>{rating.model_rating}/5</span>
                    </div>{" "}
                    <button className="btn-rep-cmt respondent button__cmt-rep">
                      <div>
                        <svg
                          width={16}
                          height={16}
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5.3335 6H10.6668"
                            stroke="#D70018"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            d="M5.3335 8.6665H9.3335"
                            stroke="#D70018"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            d="M6 11.9998H4C3.46957 11.9998 2.96086 11.7891 2.58579 11.4141C2.21071 11.039 2 10.5303 2 9.99984V4.6665C2 4.13607 2.21071 3.62736 2.58579 3.25229C2.96086 2.87722 3.46957 2.6665 4 2.6665H12C12.5304 2.6665 13.0391 2.87722 13.4142 3.25229C13.7893 3.62736 14 4.13607 14 4.6665V9.99984C14 10.5303 13.7893 11.039 13.4142 11.4141C13.0391 11.7891 12.5304 11.9998 12 11.9998H10L8 13.9998L6 11.9998Z"
                            stroke="#D70018"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                      &nbsp;Phản hồi
                    </button>{" "}
                    <div className="fieldset-bottom">
                      <div className="btn-toggle-list-comment">
                        Thu gọn phản hồi
                        <div>
                          <svg
                            height={15}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 448 512"
                          >
                            <path d="M416 352c-8.188 0-16.38-3.125-22.62-9.375L224 173.3l-169.4 169.4c-12.5 12.5-32.75 12.5-45.25 0s-12.5-32.75 0-45.25l192-192c12.5-12.5 32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25C432.4 348.9 424.2 352 416 352z"></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })} */}
        </div>
      </div>
    </div>
  );
}
