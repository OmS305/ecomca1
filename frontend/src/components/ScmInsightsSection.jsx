import { useEffect, useMemo, useState } from 'react';
import Card from './Card';
import Badge from './Badge';
import Button from './Button';

const HEATMAP_CITY_ORDER = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'];
const HEATMAP_CATEGORY_ORDER = ['Ethnic', 'Western', 'Accessories'];

const getSeasonConfig = (date = new Date()) => {
  const month = date.getMonth() + 1;

  if ([2, 3].includes(month)) {
    return {
      season: 'Wedding',
      action: 'Wedding season detected - increase Ethnic wear stock by 30%',
      accent: 'from-rose-600 via-amber-500 to-orange-400',
      note: 'Lehengas, sarees, festive kurtas and occasion-led bundles should be prioritized.'
    };
  }

  if ([9, 10, 11].includes(month)) {
    return {
      season: 'Festival',
      action: 'Festival season detected - increase Ethnic wear stock by 30%',
      accent: 'from-orange-500 via-gold-400 to-amber-300',
      note: 'Fast-moving celebration categories should be restocked ahead of festive demand spikes.'
    };
  }

  if ([4, 5, 6].includes(month)) {
    return {
      season: 'Summer',
      action: 'Summer season detected - increase breathable Western wear stock by 25%',
      accent: 'from-cyan-500 via-sky-500 to-blue-500',
      note: 'Cotton, linen and lightweight dress collections typically outperform during hotter months.'
    };
  }

  return {
    season: 'Winter',
    action: 'Winter season detected - increase outerwear and layering stock by 20%',
    accent: 'from-slate-800 via-slate-700 to-slate-500',
    note: 'Jackets, warm sets and layered basics should be front-loaded for colder demand cycles.'
  };
};

const getHeatCellStyle = (intensity) => {
  if (intensity >= 70) {
    return 'bg-red-500 text-white';
  }

  if (intensity >= 40) {
    return 'bg-yellow-300 text-gray-900';
  }

  return 'bg-emerald-400 text-gray-900';
};

const getHeatLabel = (intensity) => {
  if (intensity >= 70) {
    return 'High';
  }

  if (intensity >= 40) {
    return 'Medium';
  }

  return 'Low';
};

const cloneWarehouses = (warehouses = []) =>
  warehouses.map((warehouse) => ({
    ...warehouse,
    topProducts: (warehouse.topProducts || []).map((product) => ({ ...product }))
  }));

const ScmInsightsSection = ({ trends = [], warehouses = [] }) => {
  const [simulatedWarehouses, setSimulatedWarehouses] = useState(() => cloneWarehouses(warehouses));
  const [selectedProduct, setSelectedProduct] = useState('');
  const [transferSummary, setTransferSummary] = useState(null);

  useEffect(() => {
    const cloned = cloneWarehouses(warehouses);
    setSimulatedWarehouses(cloned);

    if (!selectedProduct && cloned.length > 0) {
      const productOptions = [...new Set(cloned.flatMap((warehouse) => (warehouse.topProducts || []).map((product) => product.name)))];
      if (productOptions.length > 0) {
        setSelectedProduct(productOptions[0]);
      }
    }
  }, [warehouses]);

  const seasonConfig = useMemo(() => getSeasonConfig(new Date()), []);

  const heatmapCities = useMemo(() => {
    const citySet = new Set(HEATMAP_CITY_ORDER);
    trends.forEach((trend) => {
      if (trend.region) {
        citySet.add(trend.region);
      }
    });

    return [...citySet].slice(0, 5);
  }, [trends]);

  const heatmapCategories = useMemo(() => {
    const categorySet = new Set(HEATMAP_CATEGORY_ORDER);
    trends.forEach((trend) => {
      if (trend.category) {
        categorySet.add(trend.category);
      }
    });

    return [...categorySet].slice(0, 3);
  }, [trends]);

  const heatmapMatrix = useMemo(() => {
    const maxDemand = Math.max(...trends.map((trend) => trend.predictedDemand || 0), 1);

    return heatmapCities.map((city) => ({
      city,
      categories: heatmapCategories.map((category) => {
        const match = trends.find((trend) => trend.region === city && trend.category === category);
        const intensity = match
          ? Math.round(((match.predictedDemand || 0) / maxDemand) * 100)
          : 18;

        return {
          category,
          intensity,
          label: getHeatLabel(intensity),
          productName: match?.productName || 'No active demand spike'
        };
      })
    }));
  }, [heatmapCategories, heatmapCities, trends]);

  const productOptions = useMemo(() => {
    return [...new Set(simulatedWarehouses.flatMap((warehouse) => (warehouse.topProducts || []).map((product) => product.name)))];
  }, [simulatedWarehouses]);

  const transferCandidates = useMemo(() => {
    if (!selectedProduct || simulatedWarehouses.length === 0) {
      return null;
    }

    const warehouseRows = simulatedWarehouses.map((warehouse) => {
      const productRecord = (warehouse.topProducts || []).find((product) => product.name === selectedProduct);
      return {
        ...warehouse,
        productQuantity: productRecord?.quantity || 0
      };
    });

    const source = [...warehouseRows].sort((a, b) => b.productQuantity - a.productQuantity)[0];
    const target = [...warehouseRows].sort((a, b) => a.productQuantity - b.productQuantity)[0];

    if (!source || !target || source.id === target.id || source.productQuantity === 0) {
      return null;
    }

    const transferUnits = Math.min(
      1000,
      Math.max(250, Math.round((source.productQuantity - target.productQuantity) / 2))
    );

    return {
      source,
      target,
      transferUnits
    };
  }, [selectedProduct, simulatedWarehouses]);

  const simulateTransfer = () => {
    if (!transferCandidates) {
      return;
    }

    const { source, target, transferUnits } = transferCandidates;

    const updatedWarehouses = simulatedWarehouses.map((warehouse) => {
      if (warehouse.id === source.id) {
        const nextTopProducts = warehouse.topProducts.map((product) =>
          product.name === selectedProduct
            ? { ...product, quantity: Math.max(product.quantity - transferUnits, 0) }
            : product
        );
        const nextCurrentStock = Math.max(warehouse.currentStock - transferUnits, 0);

        return {
          ...warehouse,
          currentStock: nextCurrentStock,
          utilizationRate: Math.round((nextCurrentStock / warehouse.capacity) * 100),
          topProducts: nextTopProducts
        };
      }

      if (warehouse.id === target.id) {
        const existingProduct = warehouse.topProducts.find((product) => product.name === selectedProduct);
        const nextTopProducts = existingProduct
          ? warehouse.topProducts.map((product) =>
              product.name === selectedProduct
                ? { ...product, quantity: product.quantity + transferUnits }
                : product
            )
          : [...warehouse.topProducts, { name: selectedProduct, quantity: transferUnits }];
        const nextCurrentStock = warehouse.currentStock + transferUnits;

        return {
          ...warehouse,
          currentStock: nextCurrentStock,
          utilizationRate: Math.round((nextCurrentStock / warehouse.capacity) * 100),
          topProducts: nextTopProducts
        };
      }

      return warehouse;
    });

    setSimulatedWarehouses(updatedWarehouses);
    setTransferSummary({
      product: selectedProduct,
      units: transferUnits,
      sourceName: source.name,
      targetName: target.name
    });
  };

  return (
    <div className="space-y-8">
      <Card className={`overflow-hidden border border-gray-200 bg-gradient-to-r ${seasonConfig.accent} text-white shadow-xl`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <Badge className="bg-white/10 text-white" variant="default">
                Seasonal Forecast
              </Badge>
              <Badge className="bg-white text-gray-900" variant="default">
                {seasonConfig.season} Season
              </Badge>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{seasonConfig.action}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-white/80">
              {seasonConfig.note}
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/60">Recommended move</p>
            <p className="mt-2 text-lg font-semibold">Rebalance purchase orders before demand spikes accelerate.</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border border-gray-200 bg-white shadow-lg">
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Demand Heatmap</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">City by category demand intensity</h2>
              <p className="mt-2 text-sm text-gray-500">
                Seeded trend demand is normalized into a city-category heatmap for quick SCM decisions.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700">Low</span>
              <span className="rounded-full bg-yellow-100 px-3 py-1 font-medium text-yellow-700">Medium</span>
              <span className="rounded-full bg-red-100 px-3 py-1 font-medium text-red-700">High</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div
              className="grid min-w-[42rem] gap-3"
              style={{ gridTemplateColumns: `11rem repeat(${heatmapCategories.length}, minmax(8rem, 1fr))` }}
            >
              <div />
              {heatmapCategories.map((category) => (
                <div
                  key={category}
                  className="rounded-2xl bg-gray-900 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  {category}
                </div>
              ))}

              {heatmapMatrix.map((row) => (
                <FragmentRow
                  key={row.city}
                  city={row.city}
                  row={row}
                />
              ))}
            </div>
          </div>
        </Card>

        <Card className="border border-gray-200 bg-gradient-to-br from-white to-beige-100 shadow-lg">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Warehouse Reallocation Simulator</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">Simulate transfer impact</h2>
            <p className="mt-2 text-sm text-gray-500">
              Choose a seeded product, identify an overstocked and understocked warehouse, and test a stock transfer live.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Product</label>
              <select
                value={selectedProduct}
                onChange={(event) => {
                  setSelectedProduct(event.target.value);
                  setTransferSummary(null);
                }}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                {productOptions.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
            </div>

            {transferCandidates ? (
              <>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <WarehouseCard
                    warehouse={transferCandidates.source}
                    title="Overstocked source"
                    quantity={transferCandidates.source.productQuantity}
                    tone="border-red-200 bg-red-50"
                  />
                  <WarehouseCard
                    warehouse={transferCandidates.target}
                    title="Understocked destination"
                    quantity={transferCandidates.target.productQuantity}
                    tone="border-emerald-200 bg-emerald-50"
                  />
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Suggested transfer</p>
                      <p className="mt-2 text-sm text-gray-600">
                        Move {transferCandidates.transferUnits.toLocaleString()} units of {selectedProduct} from {transferCandidates.source.name} to {transferCandidates.target.name}.
                      </p>
                    </div>
                    <Button variant="primary" onClick={simulateTransfer}>
                      Simulate Transfer
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-600">
                No transfer simulation is available for this product yet.
              </div>
            )}

            {transferSummary && (
              <div className="rounded-2xl border border-gold-300 bg-gold-50 p-5">
                <p className="text-sm font-semibold text-gray-900">Simulation result</p>
                <p className="mt-2 text-sm text-gray-700">
                  {transferSummary.units.toLocaleString()} units of {transferSummary.product} were reallocated from {transferSummary.sourceName} to {transferSummary.targetName}. Utilization rates below have been updated live.
                </p>
              </div>
            )}

            <div className="space-y-3">
              {simulatedWarehouses.map((warehouse) => (
                <div key={warehouse.id} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{warehouse.name}</p>
                      <p className="text-sm text-gray-500">{warehouse.location}</p>
                    </div>
                    <Badge variant={warehouse.utilizationRate > 85 ? 'warning' : warehouse.utilizationRate < 55 ? 'success' : 'default'}>
                      {warehouse.utilizationRate}% utilized
                    </Badge>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        warehouse.utilizationRate > 85
                          ? 'bg-red-500'
                          : warehouse.utilizationRate < 55
                            ? 'bg-emerald-500'
                            : 'bg-yellow-500'
                      }`}
                      style={{ width: `${Math.min(warehouse.utilizationRate, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const FragmentRow = ({ city, row }) => {
  return (
    <>
      <div className="flex items-center rounded-2xl bg-beige-50 px-4 py-4 text-sm font-semibold text-gray-900">
        {city}
      </div>
      {row.categories.map((cell) => (
        <div
          key={`${city}-${cell.category}`}
          className={`rounded-2xl px-4 py-4 transition-transform duration-200 hover:-translate-y-1 ${getHeatCellStyle(cell.intensity)}`}
          title={`${cell.productName} | ${cell.intensity}% intensity`}
        >
          <p className="text-sm font-semibold">{cell.label}</p>
          <p className="mt-1 text-2xl font-bold">{cell.intensity}%</p>
          <p className="mt-2 text-xs opacity-80">{cell.productName}</p>
        </div>
      ))}
    </>
  );
};

const WarehouseCard = ({ warehouse, title, quantity, tone }) => {
  return (
    <div className={`rounded-2xl border p-5 ${tone}`}>
      <p className="text-xs uppercase tracking-[0.16em] text-gray-500">{title}</p>
      <p className="mt-2 text-lg font-semibold text-gray-900">{warehouse.name}</p>
      <p className="mt-1 text-sm text-gray-600">{warehouse.location}</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Product units</p>
          <p className="mt-1 text-xl font-bold text-gray-900">{quantity.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Utilization</p>
          <p className="mt-1 text-xl font-bold text-gray-900">{warehouse.utilizationRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default ScmInsightsSection;
