package pricing

import (
	"fmt"

	"github.com/shopspring/decimal"
)

type Pricing struct{}

func NewPricing() *Pricing {
	return &Pricing{}
}

// EffectiveCostFactor 计算综合成本因子
// groupMultiplier: 分组倍率
// modelMultiplier: 模型倍率
// creditUSDPerCNY: 每人民币可获得美元额度
// 返回: 综合成本因子 (越小成本越低), error 如果 creditUSDPerCNY <= 0
func (p *Pricing) EffectiveCostFactor(groupMultiplier, modelMultiplier, creditUSDPerCNY decimal.Decimal) (decimal.Decimal, error) {
	if creditUSDPerCNY.LessThanOrEqual(decimal.Zero) {
		return decimal.Zero, fmt.Errorf("credit_usd_per_cny must be > 0")
	}
	factor := groupMultiplier.Mul(modelMultiplier).Div(creditUSDPerCNY)
	return factor, nil
}

// EstimateCNYCost 估算人民币成本
func (p *Pricing) EstimateCNYCost(usdCost decimal.Decimal, factor decimal.Decimal) decimal.Decimal {
	if factor.LessThanOrEqual(decimal.Zero) {
		return decimal.Zero
	}
	return usdCost.Mul(factor)
}
