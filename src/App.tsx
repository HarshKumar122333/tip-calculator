import React, { useState, useMemo } from 'react';

const Input: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon: string;
}> = ({ label, value, onChange, icon }) => (
  <div>
    <label className="block text-sm font-medium text-gray-500 mb-1">{label}</label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3">
        <span className="text-gray-500 text-xl">{icon}</span>
      </span>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          if (/^\d*\.?\d*$/.test(e.target.value)) {
            onChange(e.target.value);
          }
        }}
        placeholder="0"
        className="w-full bg-gray-100 border-none rounded-md p-2 pl-10 text-right text-2xl font-bold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  </div>
);

const TipButton: React.FC<{
  percent: number;
  selected: boolean;
  onClick: (percent: number) => void;
}> = ({ percent, selected, onClick }) => (
  <button
    onClick={() => onClick(percent)}
    className={`w-full py-2 rounded-md font-bold text-lg
      ${selected
        ? 'bg-blue-600 text-white'
        : 'bg-blue-900 text-white hover:bg-blue-700'
      }`}
  >
    {percent}%
  </button>
);

const App: React.FC = () => {
  const [bill, setBill] = useState<string>('');
  const [tipPercent, setTipPercent] = useState<string>('');
  const [numPeople, setNumPeople] = useState<string>('1');
  const [customTip, setCustomTip] = useState<string>('');
  const [activeTipType, setActiveTipType] = useState<'preset' | 'custom' | null>(null);

  const results = useMemo(() => {
    const billNum = parseFloat(bill);
    const tipNum = parseFloat(tipPercent);
    const peopleNum = parseInt(numPeople) || 1;
    if (isNaN(billNum) || billNum <= 0 || isNaN(tipNum) || tipNum < 0 || peopleNum < 1) {
      return { tipPerPerson: '0.00', totalPerPerson: '0.00' };
    }
    const totalTip = billNum * (tipNum / 100);
    const totalBill = billNum + totalTip;
    const tipPerPerson = totalTip / peopleNum;
    const totalPerPerson = totalBill / peopleNum;
    return {
      tipPerPerson: tipPerPerson.toFixed(2),
      totalPerPerson: totalPerPerson.toFixed(2),
    };
  }, [bill, tipPercent, numPeople]);

  const handleTipClick = (percent: number) => {
    setTipPercent(percent.toString());
    setActiveTipType('preset');
    setCustomTip('');
  };

  const handleCustomTipChange = (value: string) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setCustomTip(value);
      setTipPercent(value);
      setActiveTipType('custom');
    }
  };
  
  const handlePeopleChange = (value: string) => {
    if (/^\d*$/.test(value)) {
      setNumPeople(value);
    }
  };

  const handleBillChange = (value: string) => {
     if (/^\d*\.?\d*$/.test(value)) {
        setBill(value);
     }
  };

  const handleReset = () => {
    setBill('');
    setTipPercent('');
    setNumPeople('1');
    setCustomTip('');
    setActiveTipType(null);
  };

  const isResetEnabled = bill.length > 0 || tipPercent.length > 0 || numPeople !== '1';

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Input
            label="Bill"
            value={bill}
            onChange={handleBillChange}
            icon="$"
          />
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Select Tip %</label>
            <div className="grid grid-cols-3 gap-3">
              <TipButton percent={10} selected={activeTipType === 'preset' && tipPercent === '10'} onClick={handleTipClick} />
              <TipButton percent={15} selected={activeTipType === 'preset' && tipPercent === '15'} onClick={handleTipClick} />
              <TipButton percent={20} selected={activeTipType === 'preset' && tipPercent === '20'} onClick={handleTipClick} />
              <input
                type="number"
                value={customTip}
                onChange={(e) => handleCustomTipChange(e.target.value)}
                placeholder="Custom"
                className={`w-full bg-gray-100 border-none rounded-md p-2 text-center text-lg font-bold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500
                  ${activeTipType === 'custom' ? 'ring-2 ring-blue-500' : ''}`}
              />
            </div>
          </div>
          <Input
            label="Number of People"
            value={numPeople}
            onChange={handlePeopleChange}
            icon="👤"
          />
        </div>
        <div className="bg-blue-900 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white text-lg">Tip Amount</p>
                <p className="text-gray-400 text-sm">/ person</p>
              </div>
              <p className="text-blue-400 text-4xl font-bold">${results.tipPerPerson}</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-lg">Total</p>
                <p className="text-gray-400 text-sm">/ person</p>
              </div>
              <p className="text-blue-400 text-4xl font-bold">${results.totalPerPerson}</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            disabled={!isResetEnabled}
            className={`w-full py-3 rounded-md font-bold text-xl mt-8 transition-colors
              ${isResetEnabled
                ? 'bg-blue-600 text-white hover:bg-blue-500'
                : 'bg-blue-800 text-gray-500 cursor-not-allowed'
              }`}
          >
            RESET
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
