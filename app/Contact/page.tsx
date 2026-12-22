

export default function Contact() {
  return (
    <div className="max-w-[1200px] m-auto mt-[100px] mb-[100px] flex gap-[50px]">

        <section className="bg-white rounded-[4px] p-8 shadow-[0_1px_13px_0_rgba(0,0,0,0.05)] w-[360px] flex flex-col gap-[50px]">

          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[18px]">
            <div><img src="/i1.png" alt="" /></div>
            <h1 className="text-[24px] font-[600]">Call To Us</h1>
            </div>
            <p className="text-[14px]">We are available 24/7, 7 days a week.</p>
            <p className="text-[14px]">Phone: +8801611112222</p>
          </div>

          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[18px]">
            <div><img src="/i2.png" alt="" /></div>
            <h1 className="text-[24px] font-[600]">Write To US</h1>
            </div>
            <p className="text-[14px]">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-[14px]">Emails: customer@exclusive.com</p>
            <p className="text-[14px]">Emails: support@exclusive.com</p>
          </div>

        </section>

        <form className="bg-white rounded-[4px] p-8 shadow-[0_1px_13px_0_rgba(0,0,0,0.05)] w-[800px] p-[30px] flex flex-col gap-[25px]">
          <div className="flex gap-[20px]">
            <input type="text" placeholder="Name" className="w-full rounded-[4px] border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 outline-none transition-colors focus:border-gray-500" />
            <input type="text" placeholder="Email" className="w-full rounded-[4px] border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 outline-none transition-colors focus:border-gray-500" />
            <input type="text" placeholder="Phone" className="w-full rounded-[4px] border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 outline-none transition-colors focus:border-gray-500" />
          </div>
          <textarea placeholder="Your Massage" className="w-full rounded-[4px] border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 outline-none transition-colors focus:border-gray-500 "></textarea>
          <button className="bg-[#DB4444] p-[10px] w-[200px] text-[white] font-[600]">Send Massage</button>
        </form>

    </div>
  )
}
