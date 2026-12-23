import { useMemo, useState } from 'react';
import { Droplets, Lightbulb, Sun, Waves } from 'lucide-react';
import { formatBdt } from '../data/products';

interface SavingsDeviceToggle {
  id: string;
  label: string;
  detail: string;
  waterPerPersonLiters: number;
  kwhBase: number;
  bdtPerUnit: number;
  icon: typeof Lightbulb;
}

const DEVICES: SavingsDeviceToggle[] = [
  {
    id: 'bulb',
    label: 'AutoSense PIR Bulbs',
    detail: 'Corridor & washroom motion lighting',
    waterPerPersonLiters: 0,
    kwhBase: 11,
    bdtPerUnit: 105,
    icon: Lightbulb,
  },
  {
    id: 'controller',
    label: 'HydroGuard Pump Controller',
    detail: 'Zero overhead tank overflow',
    waterPerPersonLiters: 650,
    kwhBase: 16,
    bdtPerUnit: 250,
    icon: Waves,
  },
  {
    id: 'faucet',
    label: 'EcoTap Sensor / Aerators',
    detail: 'Controlled basin & kitchen flow',
    waterPerPersonLiters: 480,
    kwhBase: 2,
    bdtPerUnit: 165,
    icon: Droplets,
  },
  {
    id: 'solar',
    label: 'SunFold 20W Solar Panel',
    detail: 'Daylight charging for essentials',
    waterPerPersonLiters: 0,
    kwhBase: 14,
    bdtPerUnit: 140,
    icon: Sun,
  },
];

export function SavingsEstimator() {
  const [selected, setSelected] = useState<string[]>(['bulb', 'controller', 'faucet']);
  const [members, setMembers] = useState(4);

  const toggleDevice = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const results = useMemo(() => {
    const scale = members / 4;
    let waterLiters = 0;
    let energyKwh = 0;
    let monthlyBdt = 0;

    for (const device of DEVICES) {
      if (!selected.includes(device.id)) continue;
      waterLiters += Math.round(device.waterPerPersonLiters * members);
      energyKwh += Math.round(device.kwhBase * (0.65 + scale * 0.35));
      monthlyBdt += Math.round(device.bdtPerUnit * (0.7 + scale * 0.3));
    }

    return {
      waterLiters,
      energyKwh,
      monthlyBdt,
      annualBdt: monthlyBdt * 12,
    };
  }, [selected, members]);

  const sliderProgress = ((members - 1) / 9) * 100;

  return (
    <div className="rounded-2xl border border-[#DCE4E0] bg-white p-6 sm:p-8 dark:border-[#22332C] dark:bg-[#121C18]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
            Household Savings Estimator
          </h3>
          <p className="mt-1 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
            Select the devices you plan to install to estimate monthly utility conservation.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {DEVICES.map((device) => {
          const active = selected.includes(device.id);
          const Icon = device.icon;
          return (
            <button
              key={device.id}
              type="button"
              onClick={() => toggleDevice(device.id)}
              aria-pressed={active}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 ${
                active
                  ? 'border-[#006B47] bg-[#006B47]/[0.05] dark:border-[#1EA87A] dark:bg-[#1EA87A]/[0.08]'
                  : 'border-[#DCE4E0] bg-[#F8FAF9] hover:border-[#B6C5BD] dark:border-[#22332C] dark:bg-[#16231D] dark:hover:border-[#344B41]'
              }`}
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  active ? 'text-[#006B47] dark:text-[#1EA87A]' : 'text-[#6D8077] dark:text-[#7E9288]'
                }`}
              />
              <div>
                <p className="text-sm font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                  {device.label}
                </p>
                <p className="mt-0.5 text-xs text-[#5B6E65] dark:text-[#8FA39A]">{device.detail}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm">
          <label
            htmlFor="household-members"
            className="font-medium text-[#0E1B16] dark:text-[#EDF3F0]"
          >
            Household members
          </label>
          <span className="font-mono-tech text-sm font-semibold text-[#006B47] dark:text-[#1EA87A]">
            {members} {members === 1 ? 'person' : 'people'}
          </span>
        </div>
        <input
          id="household-members"
          type="range"
          min={1}
          max={10}
          value={members}
          onChange={(e) => setMembers(Number(e.target.value))}
          className="amanah-slider mt-3 w-full cursor-pointer bg-[#DCE4E0] dark:bg-[#22332C]"
          style={{
            background: `linear-gradient(to right, #006B47 0%, #006B47 ${sliderProgress}%, rgba(140, 160, 150, 0.35) ${sliderProgress}%, rgba(140, 160, 150, 0.35) 100%)`,
          }}
        />
      </div>

      <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E6ECE9] pt-6 dark:border-[#22332C]">
        <div>
          <p className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">Water saved / mo</p>
          <p className="mt-1 font-mono-tech text-lg font-bold text-[#0E1B16] sm:text-xl dark:text-[#EDF3F0]">
            {results.waterLiters.toLocaleString('en-US')} L
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">Power saved / mo</p>
          <p className="mt-1 font-mono-tech text-lg font-bold text-[#0E1B16] sm:text-xl dark:text-[#EDF3F0]">
            {results.energyKwh} kWh
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">Est. saved / yr</p>
          <p className="mt-1 font-mono-tech text-lg font-bold text-[#006B47] sm:text-xl dark:text-[#1EA87A]">
            {formatBdt(results.annualBdt)}
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs text-[#6B7E75] dark:text-[#788D83]">
        Illustrative estimate based on typical urban household usage patterns in Bangladesh.
      </p>
    </div>
  );
}
