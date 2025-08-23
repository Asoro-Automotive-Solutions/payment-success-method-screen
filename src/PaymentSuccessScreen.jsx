import React from 'react';
import { ArrowLeft, X, Check } from 'lucide-react';

const PaymentSuccessScreen = () => {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#4A4A4A' }}>
      {/* Background overlay */}
      <div className="fixed inset-0" style={{ backgroundColor: '#4A4A4A' }}></div>
      
      {/* Background header content - positioned to be visible above modal */}
      <div 
        className="absolute z-10 w-full flex justify-center" 
        style={{ top: 'min(117px, 8vh)' }}
      >
        <h1 
          className="text-black font-normal text-center px-4"
          style={{ 
            fontFamily: 'Axiforma',
            fontSize: 'clamp(20px, 4vw, 30px)',
            lineHeight: '1.2'
          }}
        >
          Payment Methods
        </h1>
      </div>
      
      <div 
        className="absolute z-10 w-full flex justify-center" 
        style={{ top: 'min(200px, 24vh)' }}
      >
        <p 
          className="font-normal text-center px-4 max-w-2xl opacity-0"
          style={{ 
            fontFamily: 'Axiforma',
            fontSize: 'clamp(16px, 3vw, 22px)',
            lineHeight: '1.6',
            color: 'rgba(0, 0, 0, 0.5)'
          }}
        >
          You can choose any payment method that is convenient
        </p>
      </div>

      {/* Back arrow - positioned to be visible above modal */}
      <ArrowLeft 
        className="absolute z-10 cursor-pointer" 
        style={{ 
          top: 'min(121px, 8vh)', 
          left: 'max(20px, 5vw)',
          width: 'clamp(20px, 3vw, 25px)',
          height: 'clamp(16px, 2.5vw, 20px)',
          color: '#000000'
        }}
      />
      
      {/* Main container - perfectly centered modal */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        {/* Subtitle text positioned above modal */}
        <div 
          className="absolute z-20 w-full flex justify-center"
          style={{ 
            top: 'min(150px, 15vh)'
          }}
        >
          <p 
            className="font-normal text-center px-4 max-w-2xl"
            style={{ 
              fontFamily: 'Axiforma',
              fontSize: 'clamp(16px, 3vw, 22px)',
              lineHeight: '1.6',
              color: 'rgba(0, 0, 0, 0.5)'
            }}
          >
            You can choose any payment method that is convenient
          </p>
        </div>

        {/* Modal - positioned directly below subtitle text */}
        <div 
          className="bg-gray-100 rounded-2xl absolute"
          style={{ 
            width: 'min(837px, 90vw)', 
            height: 'min(605px, 70vh)',
            backgroundColor: '#F5F5F5',
            borderRadius: '16px',
            top: 'calc(min(150px, 15vh) + 45px)',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
        >
          {/* Close button - responsive positioning */}
          <X 
            className="absolute text-gray-600 cursor-pointer"
            style={{ 
              top: 'min(49px, 8%)', 
              right: 'min(49px, 6%)',
              width: 'clamp(20px, 3vw, 24px)',
              height: 'clamp(20px, 3vw, 24px)'
            }}
          />

          {/* Inner white container - responsive sizing and positioning */}
          <div 
            className="absolute bg-white rounded-2xl"
            style={{
              width: 'min(460px, 75%)',
              height: 'min(378px, 65%)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              borderRadius: '20px'
            }}
          >

            {/* Horizontal line above circle */}
            <div 
              className="absolute"
              style={{
                width: 'clamp(80px, 20%, 120px)',
                height: '2px',
                backgroundColor: '#D3D3D3',
                top: 'min(25px, 8%)',
                left: '50%',
                transform: 'translateX(-50%)'
              }}
            ></div>

            {/* Success icon - responsive positioning */}
            <div 
              className="absolute flex items-center justify-center rounded-full"
              style={{
                width: 'clamp(50px, 8vw, 60px)',
                height: 'clamp(50px, 8vw, 60px)',
                backgroundColor: '#7CB342',
                top: 'min(40px, 12%)',
                left: '50%',
                transform: 'translateX(-50%)'
              }}
            >
              <Check 
                className="text-white" 
                style={{
                  width: 'clamp(24px, 5vw, 32px)',
                  height: 'clamp(24px, 5vw, 32px)'
                }}
              />
            </div>

            {/* Payment Successful text - closer to icon */}
            <h2 
              className="absolute text-center font-bold px-4"
              style={{
                fontFamily: 'Poppins',
                fontSize: 'clamp(16px, 3.5vw, 24px)',
                fontWeight: '700',    
                lineHeight: '130%',
                color: '#303030',
                top: 'clamp(110px, 32%, 140px)',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%'
              }}
            >
              Payment Successful
            </h2>

            {/* Buttons container - fixed positioning and sizing */}
            <div 
              className="absolute flex flex-col"
              style={{
                top: 'clamp(160px, 45%, 180px)',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '85%',
                maxWidth: '334px',
                gap: 'clamp(12px, 2.5vh, 15px)'
              }}
            >
              {/* Rate the Product button */}
              <button 
                className="text-white font-medium rounded-lg hover:opacity-90 transition-opacity w-full"
                style={{
                  backgroundColor: '#0F2A5F',
                  fontFamily: 'Axiforma',
                  fontSize: 'clamp(11px, 2.2vw, 14px)',
                  fontWeight: '500',
                  height: 'clamp(40px, 6vh, 50px)',
                  minHeight: '40px',
                  border: 'none'
                }}
                onClick={() => alert('Rate the Product clicked!')}
              >
                Rate the Product
              </button>

              {/* Purchase Invoice button - fixed border styling */}
              <button 
                className="font-medium rounded-lg hover:bg-gray-50 transition-colors w-full"
                style={{
                  border: '1px solid #15337D',
                  color: '#15337D',
                  backgroundColor: 'transparent',
                  fontFamily: 'Axiforma',
                  fontSize: 'clamp(11px, 2.2vw, 14px)',
                  fontWeight: '500',
                  height: 'clamp(40px, 6vh, 50px)',
                  minHeight: '40px'
                }}
                onClick={() => alert('Purchase Invoice clicked!')}
              >
                Purchase Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessScreen;