import React from 'react'

const page = () => {
  return (
    <div>
<figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
  <img className="w-24 h-24 rounded-full mx-auto" src="/pic2.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Generative AI is a branch of artificial intelligence that focuses on creating new content rather than just analyzing existing data. It can generate text, images, videos, music, and even computer code by learning patterns from large amounts of data. Tools like chatbots, image generators, and video creators are common examples of generative AI in action.

This technology is transforming many fields such as education, healthcare, business, and media. It helps students learn faster, supports doctors in research, assists businesses in content creation, and enables creators to turn ideas into reality quickly. By saving time and boosting creativity, generative AI is becoming an important partner for humans in problem-solving and innovation..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
       Ghulam Abbas Bhatti
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Member PAIB
      </div>
    </figcaption>
  </div>
</figure>


    </div>
  )
}

export default page