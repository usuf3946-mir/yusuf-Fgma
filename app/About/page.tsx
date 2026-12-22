
const worker = [
  {id: 1, img: '/m1.png', name: 'Tom Cruise', job: 'Founder & Chairman'},
  {id: 2, img: '/m2.png', name: 'Emma Watson', job: 'Managing Director'},
  {id: 1, img: '/m3.png', name: 'Will Smith', job: 'Product Designer'},
]

export default function About() {
  return (
    <>

    <section className="max-w-[1100px] m-auto flex gap-[50px] mt-[100px]">

      <div className="flex flex-col gap-[35px]">
        <p className="text-[56px] font-bold">Our Story</p>
        <p className="text-[17px]">Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
        <p className="text-[17px]">Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
      </div>

      <div className="w-[1770px]"><img src="/2g.png" alt="" /></div>

    </section>

    <section className="max-w-[1100px] m-auto flex mt-[100px] mb-[100px] gap-[50px]">
      {worker.map((wor) => {
        return <div key={wor.id} className="flex flex-col gap-[10px]">
          <img src={wor.img} alt="" />
          <p className="text-[35px] font-[600]">{wor.name}</p>
          <p className="text-[14px]">{wor.job}</p>
        </div>
      })}
    </section>
      
    </>
  )
}
