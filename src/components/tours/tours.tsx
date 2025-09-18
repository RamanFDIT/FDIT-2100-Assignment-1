export default function Tours() {
  return (
    <div className="flex justify-around h-90vh mx-15 my-10">
      <div className="w-1/4 h-fit pb-5 rounded-md shadow-md shadow-gray-400">
        <div className="w-full h-80 rounded-md bg-[url('/pictures/img1.png')] bg-cover bg-no-repeat relative">
          <p className="text-white font-medium bg-[#1CAA7A] inline px-2 absolute top-0 right-0 rounded-md">$1,995</p>
        </div>
        <h2 className="text-xl font-medium text-center my-2">Best of Paris in 7-Days Tour</h2>
        <p className="text-sm mx-4">Paris is synonymous with the finest things that culture can offer in art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of...</p>
        <button className=" mx-4 bg-transparent appearance-none focus:outline-none text-[#1CAA7A] text-sm font-medium">Read More</button>
      </div>
      <div className="w-1/4 h-fit pb-5 rounded-md shadow-md shadow-gray-400">
        <div className="w-full h-80 rounded-md bg-[url('/pictures/img2.png')] bg-cover bg-no-repeat relative">
          <p className="text-white font-medium bg-[#1CAA7A] inline px-2 absolute top-0 right-0 rounded-md">$3,895</p>
        </div>
        <h2 className="text-xl font-medium text-center my-2">Best of Ireland in 14 Days Tour</h2>
        <p className="text-sm mx-4">Rick Steves' Best of Ireland tour kicks off with the best of Dublin, followed by Ireland's must-see historical sites, charming towns, music-filled pubs, and seaside getaways - including Kinsale, the Dingle Peninsula, and the Cliffs of Moher.</p>
        <button className=" mx-4 bg-transparent appearance-none focus:outline-none text-[#1CAA7A] text-sm font-medium">Read More</button>
      </div>
      <div className="w-1/4 h-fit pb-5 rounded-md shadow-md shadow-gray-400">
        <div className="w-full h-80 rounded-md bg-[url('/pictures/img3.png')] bg-cover bg-no-repeat relative">
          <p className="text-white font-medium bg-[#1CAA7A] inline px-2 absolute top-0 right-0 rounded-md">$2,695</p>
        </div>
        <h2 className="text-xl font-medium text-center my-2">Best of Salzburg & Vienna in 8 Days Tour</h2>
        <p className="text-sm mx-4">Let's go where classical music, towering castles, and the-hills-are-alive scenery welcome you to the gemütlichkeit of Bavaria and opulence of Austria's Golden Age. Your Rick Steves guide will bring the history and culture of this region to life.</p>
        <button className=" mx-4 bg-transparent appearance-none focus:outline-none text-[#1CAA7A] text-sm font-medium">Read More</button>
      </div>
    </div>
  )
}
