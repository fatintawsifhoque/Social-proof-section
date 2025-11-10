import "./App.css";

function App() {
  return (
    <>
      <section className="h-full md:h-screen w-screen flex md:items-center justify-center overflow-hidden">
        <div className="w-[455px] md:w-[1095px] my-16 mx-5 ">
          <div className="w-full md:flex mb-24 md:mb-16 ">
            <div className="max-w-[455px] md:w-[410px] mb-12 md:mb-0 md:mr-[150px] ">
              <h1 className="text-center md:text-left font-bold text-[#521D52] text-5xl md:text-5xl mb-12 md:mb-6">
                10,000+ of our users love our products.
              </h1>
              <p className="text-center md:text-left text-gray-500 text-2xl md:text-base   ">
                We only provide great products combined with excellent customer
                service. See what our satisfied customers are saying about our
                services.
              </p>
            </div>
            <div className=" w-full md:w-[540px] flex flex-col gap-7 md:gap-5 md:justify-center">
              <div className="w-full md:w-[435px] rounded-xl h-[100px] md:h-[60px] bg-[#F7F2F8] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 ">
                <div className="flex items-center  gap-2.5 md:ml-7">
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                </div>
                <p className="text-[#521D52] font-bold">
                  Rated 5 Stars in Reviews
                </p>
              </div>

              <div className="w-full md:w-[435px] rounded-xl h-[100px] md:h-[60px] bg-[#F7F2F8] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 md:ml-10 ">
                <div className="flex items-center  gap-2.5 md:ml-7">
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                </div>
                <p className="text-[#521D52] font-bold">
                  Rated 5 Stars in Report Guru
                </p>
              </div>

              <div className="w-full md:w-[435px] rounded-xl h-[100px] md:h-[60px] bg-[#F7F2F8] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 md:ml-20 ">
                <div className="flex items-center  gap-2.5 md:ml-7">
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                  <img src="/icon-star.svg" alt="" />
                </div>
                <p className="text-[#521D52] font-bold">
                  Rated 5 Stars in BestTech
                </p>
              </div>
            </div>
          </div>

          
          <div className="w-full md:h-[300px] flex flex-col md:flex-row gap-9 ">
            <div className="h-[205px] w-full md:w-[340px] rounded-xl bg-[#511F50] p-5 box-border  ">
              <div className="flex gap-5 items-center mb-5  ">
                <div className="h-10 w-10 rounded-full overflow-hidden">
                  <img
                    src="image-colton.jpg"
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  {" "}
                  <h2 className="text-white font-bold text-sm">
                    Colton Smith{" "}
                  </h2>
                  <h2 className="text-[#CD6FAD] font-bold text-sm">
                    Verified Buyer{" "}
                  </h2>
                </div>
              </div>

              <p className="text-white">
                "We needed the same printed design as the one we had ordered a
                week prior. Not only did they find the original order, but we
                also received it in time. Excellent!"
              </p>
            </div>


            <div className="h-[205px] w-full md:w-[340px] rounded-xl bg-[#511F50] p-5 box-border md:mt-3.5 ">
              <div className="flex gap-5 items-center mb-5  ">
                <div className="h-10 w-10 rounded-full overflow-hidden">
                  <img
                    src="image-irene.jpg"
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  {" "}
                  <h2 className="text-white font-bold text-sm">
                    Irene Roberts {" "}
                  </h2>
                  <h2 className="text-[#CD6FAD] font-bold text-sm">
                    Verified Buyer{" "}
                  </h2>
                </div>
              </div>

              <p className="text-white">
                "Customer service is always excellent and very quick turn around. Completely
    delighted with the simplicity of the purchase and the speed of delivery."
              </p>
            </div>



            <div className="h-[205px] w-full md:w-[340px] rounded-xl bg-[#511F50] p-5 box-border md:mt-7  ">
              <div className="flex gap-5 items-center mb-5  ">
                <div className="h-10 w-10 rounded-full overflow-hidden">
                  <img
                    src="image-anne.jpg"
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  {" "}
                  <h2 className="text-white font-bold text-sm">
                    Anne Wallace{" "}
                  </h2>
                  <h2 className="text-[#CD6FAD] font-bold text-sm">
                    Verified Buyer{" "}
                  </h2>
                </div>
              </div>

              <p className="text-white">
                "Put an order with this company and can only praise them for the very high
    standard. Will definitely use them again and recommend them to everyone!"
              </p>
            </div>


          </div>
        </div>
      </section>
    </>
  );
}

export default App;
