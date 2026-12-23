const Footer = () => {
  return (
    <>
      <footer className="w-full bg-gray-500 text-white">
        <div className="xl:px-40 pb-12 lg:px-20 md:px-10 sm:px-5 px-10">
          <div className="w-full pt-12 flex flex-col sm:flex-row space-y-2 justify-start">
            <div className="w-full sm:w-2/5 pr-6 flex flex-col space-y-4">
              <h1 className="text-3xl font-bold text-white text-left ">
                Movies app
              </h1>
              <p className="opacity-60">
                Kasinostraße 60/6 og, 64293 Darmstadt Germany
              </p>
            </div>
            <div className="w-full sm:w-1/5 flex flex-col space-y-4">
              <a className="opacity-60">About Us</a>
            </div>
            <div className="w-full sm:w-1/5 flex flex-col space-y-4">
              <a className="opacity-60">Contact</a>
            </div>
          </div>
          <div className="opacity-60 pt-2">
            <p>© 2021 gastromatic.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
export default Footer;
