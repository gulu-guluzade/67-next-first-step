const ContactUs = () => {
  return (
    <div className="grid grid-cols-2 gap-x-10">
      <div className="flex flex-col items-start gap-y-2.5">
        <h3 className="capitalize text-slate-950 font-medium">let's talk</h3>

        <p className="text-slate-950">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Repellat aliquid doloribus officia nobis voluptatum
          beatae modi dolore facere, doloremque odio.
        </p>

        <form className="w-full flex flex-col items-start gap-y-3">
          <input
            className="bg-slate-50 border border-gray-400 rounded-md py-1 px-2 w-1/2"
            type="text"
            placeholder="Your name"
            autoComplete="off"
          />
          <input
            className="bg-slate-50 border border-gray-400 rounded-md py-1 px-2 w-1/2"
            type="text"
            placeholder="Your email"
            autoComplete="off"
          />
          <textarea
            className="bg-slate-50 border border-gray-400 rounded-md py-1 px-2 min-h-40 w-1/2 resize-none"
            placeholder="Your message"
          ></textarea>
          <button
            className="bg-green-500 rounded-md py-1.5 px-2 w-1/5 text-white font-medium cursor-pointer hover:bg-green-600 active:bg-gray-500"
            type="button"
          >
            Send message
          </button>
        </form>
      </div>
      <div className="overflow-hidden flex items-start justify-center">
        <img
          className="w-full"
          src="https://freefrontend.dev/assets/map-img-3.png"
          alt="image"
        />
      </div>
    </div>
  );
};

export default ContactUs;
