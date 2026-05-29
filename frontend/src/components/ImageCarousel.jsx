import Slider from "react-slick";


const ImageCarousel = () => {
  const images = [
    "/images/dosa.jpg",
    "/images/pizza.jpg",
    "/images/burger.jpg",
    "/images/sandwich.jpg",
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-6 px-4">
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt={`slide-${index}`}
              className="w-full h-60 md:h-80 lg:h-[400px] object-cover rounded-xl shadow-md"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageCarousel;
