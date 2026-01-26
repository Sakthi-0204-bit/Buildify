import React, { useState } from 'react';

const plans = [
  {
    id: 'Free',
    name: 'Free',
    price: '0',
    features: ['3 Projects', 'Basic Brand Gen', 'Standard Chat'],
    bgColor: '#a5b4fc' // Consistent Periwinkle/Indigo
  },
  {
    id: 'Starter',
    name: 'Starter',
    price: '15',
    features: ['10 Projects', 'Priority Support', 'Export to PDF'],
    bgColor: '#a5b4fc' // Consistent Periwinkle/Indigo
  },
  {
    id: 'Growth',
    name: 'Growth',
    price: '49',
    features: ['Unlimited Projects', 'Veo 4K Video', 'Search Grounding', 'Advanced Analytics'],
    popular: true,
    bgColor: '#a5b4fc' // Consistent Periwinkle/Indigo
  },
  {
    id: 'Enterprise',
    name: 'Enterprise',
    price: '199',
    features: ['Everything in Growth', 'Dedicated Account Manager', 'Custom API Access', 'Team Seats'],
    bgColor: '#a5b4fc' // Consistent Periwinkle/Indigo
  }
];

interface SubscriptionProps {
  currentPlan: string;
  onUpgrade: (planId: string) => void;
}

export const Subscription: React.FC<SubscriptionProps> = ({ currentPlan, onUpgrade }) => {
  const [processing, setProcessing] = useState<string | null>(null);

  const handleUpgrade = (planId: string) => {
    setProcessing(planId);
    setTimeout(() => {
      onUpgrade(planId);
      setProcessing(null);
      alert(`Successfully switched to ${planId} Plan!`);
    }, 1500);
  };

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      <div className="text-center max-w-2xl mx-auto pt-8">
        <h2 className="text-4xl font-extrabold text-white mb-4">Upgrade Your Workspace</h2>
        <p className="text-slate-400 text-lg">Current Plan: <span className="text-indigo-400 font-bold">{currentPlan}</span></p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto px-4 justify-items-center">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className="card"
            style={{ backgroundColor: plan.bgColor }}
          >
             <div className="pricing-block-content">
                <p className="pricing-plan">{plan.name}</p>
                <div className="price-value">
                  <p className="price-number">$<span className="price-integer">{plan.price}</span></p>
                  <div id="priceDiscountCent">/mo</div>
                </div>
                <div className="pricing-note">{plan.id === 'Free' ? 'free forever' : 'billed monthly'}</div>
                
                <ul className="check-list" role="list">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="check-list-item">
                      <svg
                        version="1.0"
                        preserveAspectRatio="xMidYMid meet"
                        height="16"
                        viewBox="0 0 30 30.000001"
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ color: '#05060f' }}
                      >
                        <defs>
                          <clipPath id={`clip-${plan.id}-${i}`}>
                            <path
                              fill="currentColor"
                              clipRule="nonzero"
                              d="M 2.328125 4.222656 L 27.734375 4.222656 L 27.734375 24.542969 L 2.328125 24.542969 Z M 2.328125 4.222656"
                            ></path>
                          </clipPath>
                        </defs>
                        <g clipPath={`url(#clip-${plan.id}-${i})`}>
                          <path
                            fillRule="nonzero"
                            fillOpacity="1"
                            d="M 27.5 7.53125 L 24.464844 4.542969 C 24.15625 4.238281 23.65625 4.238281 23.347656 4.542969 L 11.035156 16.667969 L 6.824219 12.523438 C 6.527344 12.230469 6 12.230469 5.703125 12.523438 L 2.640625 15.539062 C 2.332031 15.84375 2.332031 16.335938 2.640625 16.640625 L 10.445312 24.324219 C 10.59375 24.472656 10.796875 24.554688 11.007812 24.554688 C 11.214844 24.554688 11.417969 24.472656 11.566406 24.324219 L 27.5 8.632812 C 27.648438 8.488281 27.734375 8.289062 27.734375 8.082031 C 27.734375 7.875 27.648438 7.679688 27.5 7.53125 Z M 27.5 7.53125"
                            fill="currentColor"
                          ></path>
                        </g>
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                
                {currentPlan === plan.id ? (
                  <button disabled className="w-full py-3 rounded-lg bg-black text-white font-bold opacity-80 cursor-default">
                    Active
                  </button>
                ) : (
                  <button 
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={!!processing}
                    className="w-full py-3 rounded-lg font-bold bg-[#05060f] text-white hover:bg-black/80 transition-opacity disabled:opacity-50"
                  >
                    {processing === plan.id ? '...' : 'Select Plan'}
                  </button>
                )}
             </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 rounded-xl p-6 text-center text-sm text-slate-500 max-w-2xl mx-auto border border-slate-800">
        <p>Payments are securely processed. You can cancel anytime from your account settings.</p>
      </div>
    </div>
  );
};