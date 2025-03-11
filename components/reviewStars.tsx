
import Image from 'next/image';
interface ReviewStarsProps {
  rating: number;
}
function ReviewStars({ rating }: ReviewStarsProps) {
    const oneGreenStar = (

      <span className="relative h-4 w-4">
        <Image
          alt=""
          src={"/Star green.png"}
          layout="fill"
          objectFit="contain"
          objectPosition="center"
        ></Image>
      </span>
    
    )
    const oneGrayStar = (
   
      <span className="relative h-4 w-4">
        <Image
          alt=""
          src={"/Star gray.png"}
          layout="fill"
          objectFit="contain"
          objectPosition="center"
        ></Image>
      </span>
    
    )
    const oneYellowStar = (
       
            <span className="relative h-4 w-4">
                <Image
                    alt=""
                    src={"/Star yellow.png"}
                    layout="fill"
                    objectFit="contain"
                    objectPosition="center"
                ></Image>
            </span>
        
    );
    if (rating === 0) {
      return [oneGrayStar, oneGrayStar, oneGrayStar, oneGrayStar, oneGrayStar];
    } else if (rating === 1) {
      return [oneGreenStar, oneGrayStar, oneGrayStar, oneGrayStar, oneGrayStar];
    }
    else if (rating === 2) {
      return [oneGreenStar, oneGreenStar, oneGrayStar, oneGrayStar, oneGrayStar];
    }
    else if (rating === 3) {
      return [oneGreenStar, oneGreenStar, oneGreenStar, oneGrayStar, oneGrayStar];
    }
    else if (rating === 4) {
      return [oneGreenStar, oneGreenStar, oneGreenStar, oneGreenStar, oneGrayStar];
    }
    else if (rating === 5) {
      return [oneGreenStar, oneGreenStar, oneGreenStar, oneGreenStar, oneGreenStar];
    }
    return (
      <>
        <span className="relative h-4 w-4">
          <Image
            alt=""
            src={"/Star gray.png"}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          ></Image>
        </span>
        <span className="relative h-4 w-4">
          <Image
            alt=""
            src={"/Star gray.png"}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          ></Image>
        </span>
        <span className="relative h-4 w-4">
          <Image
            alt=""
            src={"/Star gray.png"}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          ></Image>
        </span>
        <span className="relative h-4 w-4">
          <Image
            alt=""
            src={"/Star gray.png"}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          ></Image>
        </span>
        <span className="relative h-4 w-4">
          <Image
            alt=""
            src={"/Star gray.png"}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          ></Image>
        </span>
      </>
    );
  };


export default ReviewStars