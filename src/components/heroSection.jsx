// import React from 'react'
// هنا هاي الصور زي الروابط الي بالناف بار جبناها من الجيت هاب تبعنا لانو عملنالها ريبوستيري للمشروع هاد
// ف من هناك بنجيب هاد الكونست ولينكات الصور

const images = ["", "", ""];

function HeroSection() {
  return (
    <div>
      <section
        id="home"
        className="app-container pt-24 pb-12 overflow-hidden sm:overflow-visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* leftContent */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="gradient-text">Artificial Intelligence</span>
              <br />
              for a Smarter Future
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
              distinctio beatae molestiae vero sint error deleniti mollitia
              nihil. Beatae similique ipsa consequuntur voluptates? Excepturi
              assumenda, laborum libero totam minus saepe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a className="btn-primary" href="">
                Explore AI Solution
              </a>
              <a className="btn-outline" href="">
                Learn More
              </a>
            </div>
            <div className="pt-4 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {" "}
                {/*فكرة السالب انك انت بدل ما بتعدهم عن الطبيعي تنين انت بتقربهم */}
                {images.mab((img, index) => {
                  <img
                    className="avatar"
                    key={index}
                    src="img"
                    alt={"User ${i + 1}"}
                  />;
                })}
              </div>
              <p className="text-sm font-medium text-gray-600">
                Trusted by {/*space */}
                <span className="text-primary font-bold">
                  10,000+ People worldwide
                </span>
              </p>
            </div>
          </div>
          {/* rightContent */}
          <div className="w-full h-80 md:h-[600px]">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src=""
              alt="heroSection"
            />

            <div className="absolute w-32 h-32 rounded-full bg-secondary/20 -bottom-6 -left-6 blur-xl"></div>
           <div className="absolute w-32 h-32 rounded-full  bg-accent/20 -top-6 -right-6 blur-xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HeroSection;
