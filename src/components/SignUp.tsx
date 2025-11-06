import GmailIcon from "/public/assets/gmail.png";
import facecbookIcon from "/public/assets/facebook.png";
import githubIcon from "/public/assets/github.png";
import linkedinIcon from "/public/assets/linkedin.png";

type SignInProps = {
  setSignUpActive: React.Dispatch<React.SetStateAction<boolean>>;
};
export default function SignUp({ setSignUpActive }: SignInProps) {
  return (
    <div className="box flex flex-row items-center justify-between w-[768px] rounded-[30px] bg-white">
      <div className="right bg-[#512da8] rounded-l-[30px] rounded-r-[150px] w-[384px] h-[480px] flex flex-col items-center justify-center">
        <h2 className="text-[32px] font-semibold text-white">Welcome Back!</h2>
        <p className="mt-[20px] text-[14px] w-[300px] text-center text-white tracking-[0.3px]">
          Enter your personal details to use all of site features
        </p>
        <button
          onClick={() => setSignUpActive(false)}
          className="mt-[20px] w-[147px] border-[1px] border-white rounded-[8px] text-white text-[12px] py-[10px] cursor-pointer"
        >
          Sign In
        </button>
      </div>
      <div className="left flex flex-col mt-[40px] mb-[40px] w-[384px] items-center">
        <h1 className="text-[32px] font-bold">Create Account</h1>
        <div className="buttons flex items-center gap-[20px] mt-[20px]">
          <div className="gmail flex items-center justify-center w-[40px] rounded-[20%] cursor-pointer border-[1px] border-[#ccc] py-[6px]">
            <img
              src={GmailIcon}
              alt="gmail icon"
              className="w-[16px] h-[13px]"
            />
          </div>
          <div className="facebook flex items-center justify-center w-[40px] rounded-[20%] cursor-pointer border-[1px] border-[#ccc] py-[6px]">
            <img
              src={facecbookIcon}
              alt="facebook icon"
              className="w-[16px] h-[13px]"
            />
          </div>
          <div className="github flex items-center justify-center w-[40px] rounded-[20%] cursor-pointer border-[1px] border-[#ccc] py-[6px]">
            <img
              src={githubIcon}
              alt="github Icon"
              className="w-[16px] h-[13px]"
            />
          </div>
          <div className="linkedin flex items-center justify-center w-[40px] rounded-[20%] cursor-pointer border-[1px] border-[#ccc] py-[6px]">
            <img
              src={linkedinIcon}
              alt="linkedin Icon"
              className="w-[16px] h-[13px]"
            />
          </div>
        </div>
        <div className="form mt-[20px] flex flex-col items-center">
          <p className="text-[12px] font-normal">
            or use your email for registration
          </p>
          <div className="name mt-[8px]">
            <input
              type="text"
              className="w-[304px] py-[10px] px-[15px] rounded-[8px] text-[13px] bg-[#eee] outline-none"
              placeholder="Name"
            />
          </div>
          <div className="email mt-[12px]">
            <input
              type="text"
              className="w-[304px] py-[10px] px-[15px] rounded-[8px] text-[13px] bg-[#eee] outline-none"
              placeholder="Email"
            />
          </div>
          <div className="pass mt-[12px]">
            <input
              type="password"
              className="w-[304px] py-[10px] px-[15px] rounded-[8px] text-[13px] bg-[#eee] outline-none"
              placeholder="Passsword"
            />
          </div>
          <button className="mt-[15px] w-[143px] rounded-[8px] bg-[#512da8] py-[10px] text-center cursor-pointer text-[12px] text-white">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
