/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clock, 
  PlusCircle, 
  Phone, 
  Layout,
  Sofa,
  Sparkles,
  Eye,
  MousePointer2,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  Layers,
  Search,
  Star,
  TrendingUp,
  Target,
  X,
  CheckCircle2,
  ChevronRight
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
};

const PlanCard = ({ title, price, target, content, duration, problems, index, imageUrl, detailedInfo }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div 
        {...fadeInUp}
        transition={{ delay: index * 0.1, duration: 1 }}
        className="p-12 border-b border-stone-100 bg-white relative group overflow-hidden"
      >
        {/* Decorative Number Background */}
        <div className="absolute -top-10 -right-10 text-[200px] font-display font-black text-stone-50 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity duration-1000">
          0{index + 1}
        </div>

        <div className="mb-12 relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div className="max-w-[65%]">
              <span className="label-caps">方案套餐 0{index + 1}</span>
              <h3 className="text-4xl font-sans font-black tracking-tighter mb-3 leading-tight">{title}</h3>
              <div className="h-1.5 w-12 bg-emerald-500 rounded-full" />
            </div>
            <div className="text-right">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest mb-1">起售价 / FROM</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-bold text-stone-400">¥</span>
                  <span className="price-tag text-stone-900 leading-none">{price}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Plan Specific Image */}
          <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden mb-12 shadow-2xl group-hover:shadow-emerald-900/10 transition-all duration-1000 ease-out relative">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </div>

        <div className="space-y-12 relative z-10">
          <div className="max-w-[95%]">
            <span className="label-caps">适合对象 / TARGET PROFILE</span>
            <p className="text-xl text-stone-700 leading-relaxed font-semibold font-sans border-l-2 border-emerald-500/20 pl-6">{target}</p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <span className="label-caps">交付内容 / DELIVERABLES</span>
            <div className="grid grid-cols-1 gap-3">
              {content.map((item: string, i: number) => (
                <div key={i} className="flex items-start gap-4 group/item">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover/item:scale-150 transition-transform" />
                  <span className="text-[15px] text-stone-800 font-semibold tracking-tight leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-8 border-y border-stone-100">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-xs font-black text-stone-900 uppercase tracking-[0.25em]">交付周期：{duration}</span>
            </div>
            <button 
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all cursor-pointer"
            >
              查看详情 / DETAILS
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-stone-50 p-8 rounded-[32px] border border-stone-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-[0.05]">
              <Zap className="w-12 h-12" />
            </div>
            <span className="label-caps !mb-6">核心优化方向 / FOCUS AREAS</span>
            <div className="flex flex-wrap gap-3">
              {problems.map((p: string, i: number) => (
                <span key={i} className="px-4 py-2 bg-white text-[10px] text-stone-900 font-black rounded-xl shadow-sm border border-stone-200 uppercase tracking-widest">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal Implementation */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                <div>
                  <span className="label-caps !mb-1">方案详情 / PLAN DETAILS</span>
                  <h4 className="text-2xl font-sans font-black tracking-tight">{title}</h4>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-12 h-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-stone-900 hover:border-stone-900 transition-all shadow-sm"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Section 1: Value Proposition */}
                <section>
                  <h5 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-4">核心价值 / CORE VALUE</h5>
                  <p className="text-lg text-stone-800 font-medium leading-relaxed italic">
                    {detailedInfo.value}
                  </p>
                </section>

                {/* Section 2: Detailed Workflow */}
                <section>
                  <h5 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-6">执行流程 / WORKFLOW</h5>
                  <div className="space-y-6">
                    {detailedInfo.steps.map((step: any, i: number) => (
                      <div key={i} className="flex gap-5">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-stone-900 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                            0{i + 1}
                          </div>
                          {i !== detailedInfo.steps.length - 1 && (
                            <div className="w-px h-full bg-stone-100 my-2" />
                          )}
                        </div>
                        <div className="pb-4">
                          <h6 className="text-sm font-black mb-1">{step.title}</h6>
                          <p className="text-xs text-stone-500 leading-relaxed font-medium">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Modal Footer */}
              <div className="p-8 border-t border-stone-100 bg-stone-50/50">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                  }}
                  className="w-full py-5 bg-stone-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3 group"
                >
                  立即预约咨询 / BOOK NOW
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808] flex justify-center py-0 sm:py-20 grain">
      {/* Container - simulating a vertical long image */}
      <div className="w-full max-w-lg bg-white shadow-[0_100px_200px_-50px_rgba(0,0,0,0.7)] overflow-hidden relative border-x border-stone-900/20">
        
        {/* 1. Hero Section - Clean & Professional */}
        <header className="relative bg-[#080808] text-white pt-40 pb-24 px-12 overflow-hidden min-h-[850px] flex flex-col justify-center">
          {/* Background Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover opacity-40"
              alt="Background"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-[#080808]/80 to-[#080808]" />
          </div>

          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <span className="text-emerald-500 font-black tracking-[0.4em] text-[10px] uppercase block mb-4">
                DOUYIN LOCAL LIFE · VISUAL STRATEGY
              </span>
              <div className="h-px w-12 bg-emerald-500" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="text-6xl font-sans font-black leading-[1.15] mb-10 tracking-tight">
                家具门店<br />
                <span className="text-emerald-500">抖音本地生活</span><br />
                视觉全案
              </h1>
              <p className="text-stone-400 text-lg leading-relaxed max-w-[340px] font-medium mb-16">
                拒绝平庸模板，用原创视觉重塑门店竞争力，让每一张图都具备转化力。
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-12 border-t border-white/10 pt-12">
              <div className="flex flex-col">
                <span className="text-[9px] text-stone-500 uppercase tracking-[0.3em] font-black mb-2">交付效率 / DELIVERY</span>
                <span className="text-3xl font-sans font-bold text-white tracking-tight">5<span className="text-emerald-500 text-sm ml-1">天内交付</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-stone-500 uppercase tracking-[0.3em] font-black mb-2">服务承诺 / COMMITMENT</span>
                <span className="text-3xl font-sans font-bold text-white tracking-tight">100%<span className="text-emerald-500 text-sm ml-1">原创定制</span></span>
              </div>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="absolute bottom-0 right-0 p-12 opacity-10">
            <div className="text-[120px] font-black leading-none select-none">VISUAL</div>
          </div>
        </header>

        {/* 2. Editorial Quote - High Impact */}
        <section className="py-28 px-12 bg-stone-50 border-b border-stone-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
            <Layout className="w-full h-full scale-150 rotate-12" />
          </div>
          <motion.div {...fadeInUp} className="relative z-10">
            <span className="label-caps !text-center mb-10">核心设计哲学 / PHILOSOPHY</span>
            <p className="text-3xl font-sans font-bold text-stone-900 leading-[1.6] text-center max-w-[440px] mx-auto tracking-tight">
              “ 好的设计不是为了美化，<br />
              而是为了在 <span className="text-emerald-600 font-black underline decoration-emerald-200 underline-offset-8">3秒</span> 内<br />
              完成信息的精准传递。”
            </p>
          </motion.div>
        </section>

        {/* 3. Comparison Section - Refined */}
        <section className="p-16 bg-white border-b border-stone-100">
          <motion.div {...fadeInUp}>
            <span className="label-caps">视觉进化对比 / EVOLUTION</span>
            <h2 className="text-4xl font-sans font-black mb-14 tracking-tighter">从“陈旧”到“先锋”</h2>
            
            <div className="relative rounded-[48px] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.4)] border border-stone-100 group">
              <div className="grid grid-cols-2 h-[540px]">
                {/* Before */}
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-50 grayscale" alt="Before" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8 text-center">
                    <span className="text-[11px] text-stone-400 uppercase tracking-[0.5em] mb-4 font-black">优化前 / ORIGINAL</span>
                    <p className="text-xl text-stone-300 font-bold leading-relaxed">视觉陈旧 / 质感全无</p>
                  </div>
                </div>
                {/* After */}
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="After" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-emerald-950/30 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/40">
                      <Sofa className="w-8 h-8 text-black" />
                    </div>
                    <span className="text-[11px] text-emerald-400 uppercase tracking-[0.5em] mb-4 font-black">优化后 / OPTIMIZED</span>
                    <p className="text-2xl text-white font-black leading-relaxed">大牌质感 / 激发欲望</p>
                  </div>
                </div>
              </div>
              {/* Divider Line */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/30 z-20 shadow-2xl" />
            </div>
          </motion.div>
        </section>

        {/* 4. Target Audience - Bento Grid Style */}
        <section className="p-16 bg-stone-50 border-b border-stone-100">
          <motion.div {...fadeInUp}>
            <div className="text-center mb-16">
              <span className="label-caps">目标客群 / TARGET</span>
              <h2 className="text-3xl font-sans font-black tracking-tighter">谁需要这项服务？</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Layers />, title: "视觉竞争力", desc: "提升实木/真皮家具质感，匹配高端客群" },
                { icon: <MousePointer2 />, title: "吸睛力重塑", desc: "让沙发/床垫主图在同质化竞争中脱颖而出" },
                { icon: <Sparkles />, title: "全链路标准", desc: "建立统一的家具品牌视觉体系，强化信任" },
                { icon: <Eye />, title: "高转化逻辑", desc: "深度优化详情页场景化动线，锁住进店流量" }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white rounded-[32px] border border-stone-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
                  <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center mb-6 text-stone-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h4 className="text-base font-black mb-2">{item.title}</h4>
                  <p className="text-[11px] text-stone-400 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 5. Process Section - Brutalist Style */}
        <section className="p-16 bg-white border-b border-stone-100 overflow-hidden">
          <motion.div {...fadeInUp}>
            <span className="label-caps">服务流程 / PROCESS</span>
            <h2 className="text-3xl font-sans font-black mb-16 tracking-tighter">我们的优化逻辑</h2>
            <div className="space-y-16">
              {[
                { num: "01", title: "深度诊断", desc: "全维度分析家具门店现有页面痛点与流失环节" },
                { num: "02", title: "视觉重构", desc: "围绕家具核心卖点，重构高点击视觉层级" },
                { num: "03", title: "逻辑承接", desc: "优化详情页场景化动线，引导用户快速下单" }
              ].map((step, i) => (
                <div key={i} className="flex gap-10 items-start group">
                  <span className="text-6xl font-display font-black text-stone-100 group-hover:text-emerald-500 transition-colors duration-500 leading-none">
                    {step.num}
                  </span>
                  <div className="pt-2">
                    <h4 className="text-lg font-black mb-2">{step.title}</h4>
                    <p className="text-sm text-stone-500 font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <div className="bg-stone-50/50">
          <PlanCard 
            index={0}
            imageUrl="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200"
            title="试单体验包"
            price="1,280"
            target="“ 以最小成本，开启门店视觉的第一次进化。”"
            content={[
              "1次页面全维度诊断报告",
              "1张高点击团购/代金券主图",
              "1张场景化营销氛围图",
              "1版详情页首屏视觉重构",
              "1张活动氛围封面图",
              "2轮极致细节打磨"
            ]}
            duration="5 天内"
            problems={["视觉层级重塑", "核心卖点聚焦", "吸睛力提升"]}
            detailedInfo={{
              value: "适合想要尝试视觉升级效果，但预算有限或处于观望阶段的家具门店。通过核心单品的重塑，验证视觉对点击率的直接提升。",
              steps: [
                { title: "深度访谈", desc: "了解门店主推款及目标客群画像" },
                { title: "视觉诊断", desc: "分析现有页面在抖音环境下的竞争弱点" },
                { title: "核心重构", desc: "针对单款爆品进行高点击视觉创作" },
                { title: "交付复盘", desc: "提供后续页面自主优化的建议指南" }
              ]
            }}
          />

          <PlanCard 
            index={1}
            imageUrl="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1200"
            title="页面修复包"
            price="2,380"
            target="“ 系统性梳理承接逻辑，让流量转化为销量。”"
            content={[
              "1次深度页面逻辑改版建议",
              "2张黄金点击位主图设计",
              "1套核心单品场景化视觉",
              "1套详情页前3屏深度优化",
              "1张品牌活动专属海报",
              "1份专业视觉逻辑白皮书",
              "2轮极致细节打磨"
            ]}
            duration="5 天内"
            problems={["转化动线优化", "视觉重心明确", "品牌调性统一"]}
            detailedInfo={{
              value: "针对有流量但转化低、页面逻辑混乱的门店。我们不仅优化图片，更重构用户的浏览心理动线，让每一屏都在说服客户下单。",
              steps: [
                { title: "全站逻辑梳理", desc: "重新规划详情页的信息展示优先级" },
                { title: "视觉氛围营造", desc: "根据家具风格匹配高质感生活场景视觉" },
                { title: "信任背书构建", desc: "强化品牌专业度与售后保障的视觉传达" },
                { title: "细节极致打磨", desc: "确保交付素材在视觉细节上的完美呈现" }
              ]
            }}
          />

          <PlanCard 
            index={2}
            imageUrl="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=1200"
            title="节点活动包"
            price="3,980"
            target="“ 针对大促节点，打造极具爆发力的活动视觉。”"
            content={[
              "1次全案活动视觉动线梳理",
              "2张高转化活动爆款主图",
              "2张主推商品/代金券图",
              "1套详情页前5屏沉浸式优化",
              "2张活动专属场景氛围图",
              "1版全站活动视觉统一标准",
              "2轮极致细节打磨"
            ]}
            duration="7 天"
            problems={["活动氛围营造", "信息传达精简", "转化效能突破"]}
            detailedInfo={{
              value: "专为双11、618或品牌周年庆打造。通过极具冲击力的活动氛围，营造紧迫感与价值感，助力门店在活动期间实现业绩爆发。",
              steps: [
                { title: "活动全案策划", desc: "从视觉角度配合营销节奏进行全链路设计" },
                { title: "爆款视觉压制", desc: "打造在海量信息中瞬间脱颖而出的活动主图" },
                { title: "沉浸式会场设计", desc: "重构详情页，营造“不买就亏”的活动氛围" },
                { title: "全渠道视觉分发", desc: "提供适配朋友圈、粉丝群等全渠道素材" }
              ]
            }}
          />
        </div>

        {/* 7. Add-ons - Dark Luxury */}
        <section className="p-16 bg-[#080808] text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
            <Search className="absolute -bottom-20 -right-20 w-64 h-64 rotate-12" />
          </div>
          <motion.div {...fadeInUp} className="relative z-10">
            <h2 className="text-3xl font-sans font-black mb-16 flex items-center gap-5">
              <PlusCircle className="w-8 h-8 text-emerald-500" />
              增值服务 / ADD-ONS
            </h2>
            <div className="space-y-12">
              {[
                { title: "极速交付", desc: "48小时内优先排期交付", price: "+30%" },
                { title: "单项加购", desc: "新增主图 / 海报 / 商品图", price: "¥300+" },
                { title: "详情延展", desc: "超出套餐屏数部分", price: "¥200/屏" },
                { title: "源文件包", desc: "PSD / AI 矢量源文件交付", price: "30%" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center group cursor-default">
                  <div className="max-w-[70%]">
                    <h4 className="text-base font-black group-hover:text-emerald-500 transition-colors duration-300">{item.title}</h4>
                    <p className="text-[11px] text-stone-600 mt-2 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-display font-bold text-emerald-500 text-glow">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 8. Trust Badges */}
        <section className="p-16 bg-stone-50 border-y border-stone-100">
          <div className="grid grid-cols-2 gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck className="w-8 h-8 text-emerald-800" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] mb-2">专业保障</span>
              <p className="text-[10px] text-stone-400 font-medium leading-relaxed">500强家具品牌合作经验<br />深度理解行业逻辑</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <Award className="w-8 h-8 text-emerald-800" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] mb-2">原创设计</span>
              <p className="text-[10px] text-stone-400 font-medium leading-relaxed">拒绝模板化平庸设计<br />每一像素纯手工打磨</p>
            </div>
          </div>
        </section>

        {/* 9. Footer - Dark Luxury */}
        <footer className="relative bg-[#050505] text-white pt-32 pb-20 px-12 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-15">
            <img src="https://picsum.photos/seed/luxury-furniture-dark-3/1200/1200" className="w-full h-full object-cover grayscale" alt="footer" referrerPolicy="no-referrer" />
          </div>

          <motion.div {...fadeInUp} className="relative z-10">
            <h2 className="text-4xl font-sans font-black mb-8 tracking-tighter">开启视觉进化</h2>
            <p className="text-base text-stone-500 leading-relaxed mb-20 max-w-[320px] mx-auto font-medium border-t border-white/5 pt-8">
              先看页面表达是否更顺、风格是否更适合门店，再决定要不要继续做后续活动优化
            </p>
            
            <div className="p-12 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl shadow-2xl relative group">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-3 bg-emerald-500 text-black text-[11px] font-black uppercase tracking-[0.3em] rounded-full shadow-2xl shadow-emerald-500/40">
                立即咨询 / CONTACT
              </div>
              
              <div className="flex flex-col items-center gap-8">
                <div className="relative">
                  <div className="w-24 h-24 bg-emerald-500 rounded-[32px] flex items-center justify-center shadow-[0_0_60px_rgba(16,185,129,0.6)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 relative z-10">
                    <Phone className="w-12 h-12 text-black" />
                  </div>
                  {/* Decorative Seal Ring */}
                  <div className="absolute inset-0 -m-4 border border-emerald-500/20 rounded-[40px] animate-spin-slow pointer-events-none" />
                </div>
                <div>
                  <p className="text-4xl font-display font-bold tracking-tighter mb-2 gold-gradient-soft">15058157182</p>
                  <p className="text-[11px] text-stone-500 uppercase tracking-[0.5em] font-black">同步微信 / 电话 / 作品集</p>
                </div>
              </div>
            </div>

            <div className="mt-24 pt-12 border-t border-white/5 flex flex-col items-center gap-8">
              <div className="flex gap-10 opacity-30">
                <span className="text-[10px] font-black tracking-[0.4em] hover:opacity-100 transition-opacity cursor-pointer">BEHANCE</span>
                <span className="text-[10px] font-black tracking-[0.4em] hover:opacity-100 transition-opacity cursor-pointer">DOUYIN</span>
                <span className="text-[10px] font-black tracking-[0.4em] hover:opacity-100 transition-opacity cursor-pointer">WECHAT</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] text-stone-700 uppercase tracking-[0.6em] font-black">
                  FURNITURE DIGITAL STRATEGY © 2026
                </p>
                <div className="h-1 w-12 bg-stone-900 rounded-full" />
              </div>
            </div>
          </motion.div>
        </footer>

      </div>
    </div>
  );
}
