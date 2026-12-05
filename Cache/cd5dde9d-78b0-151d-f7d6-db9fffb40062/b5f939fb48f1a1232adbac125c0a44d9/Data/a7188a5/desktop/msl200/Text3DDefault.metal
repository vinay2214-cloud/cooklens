#pragma clang diagnostic ignored "-Wmissing-prototypes"
#include <metal_stdlib>
#include <simd/simd.h>
using namespace metal;
namespace SNAP_VS {
int sc_GetStereoViewIndex()
{
return 0;
}
}
#ifndef sc_TextureRenderingLayout_Regular
#define sc_TextureRenderingLayout_Regular 0
#define sc_TextureRenderingLayout_StereoInstancedClipped 1
#define sc_TextureRenderingLayout_StereoMultiview 2
#endif
constant bool ENABLE_STIPPLE_PATTERN_TEST [[function_constant(0)]];
constant bool ENABLE_STIPPLE_PATTERN_TEST_tmp = is_function_constant_defined(ENABLE_STIPPLE_PATTERN_TEST) ? ENABLE_STIPPLE_PATTERN_TEST : false;
constant bool InnerEdgeTexHasSwappedViews [[function_constant(1)]];
constant bool InnerEdgeTexHasSwappedViews_tmp = is_function_constant_defined(InnerEdgeTexHasSwappedViews) ? InnerEdgeTexHasSwappedViews : false;
constant bool SC_USE_CLAMP_TO_BORDER_InnerEdgeTex [[function_constant(2)]];
constant bool SC_USE_CLAMP_TO_BORDER_InnerEdgeTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_InnerEdgeTex) ? SC_USE_CLAMP_TO_BORDER_InnerEdgeTex : false;
constant bool SC_USE_CLAMP_TO_BORDER_backCapTex [[function_constant(3)]];
constant bool SC_USE_CLAMP_TO_BORDER_backCapTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_backCapTex) ? SC_USE_CLAMP_TO_BORDER_backCapTex : false;
constant bool SC_USE_CLAMP_TO_BORDER_frontCapTex [[function_constant(4)]];
constant bool SC_USE_CLAMP_TO_BORDER_frontCapTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_frontCapTex) ? SC_USE_CLAMP_TO_BORDER_frontCapTex : false;
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture [[function_constant(5)]];
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_intensityTexture) ? SC_USE_CLAMP_TO_BORDER_intensityTexture : false;
constant bool SC_USE_CLAMP_TO_BORDER_outerEdgeTex [[function_constant(6)]];
constant bool SC_USE_CLAMP_TO_BORDER_outerEdgeTex_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_outerEdgeTex) ? SC_USE_CLAMP_TO_BORDER_outerEdgeTex : false;
constant bool SC_USE_UV_MIN_MAX_InnerEdgeTex [[function_constant(7)]];
constant bool SC_USE_UV_MIN_MAX_InnerEdgeTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_InnerEdgeTex) ? SC_USE_UV_MIN_MAX_InnerEdgeTex : false;
constant bool SC_USE_UV_MIN_MAX_backCapTex [[function_constant(8)]];
constant bool SC_USE_UV_MIN_MAX_backCapTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_backCapTex) ? SC_USE_UV_MIN_MAX_backCapTex : false;
constant bool SC_USE_UV_MIN_MAX_frontCapTex [[function_constant(9)]];
constant bool SC_USE_UV_MIN_MAX_frontCapTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_frontCapTex) ? SC_USE_UV_MIN_MAX_frontCapTex : false;
constant bool SC_USE_UV_MIN_MAX_intensityTexture [[function_constant(10)]];
constant bool SC_USE_UV_MIN_MAX_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_intensityTexture) ? SC_USE_UV_MIN_MAX_intensityTexture : false;
constant bool SC_USE_UV_MIN_MAX_outerEdgeTex [[function_constant(11)]];
constant bool SC_USE_UV_MIN_MAX_outerEdgeTex_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_outerEdgeTex) ? SC_USE_UV_MIN_MAX_outerEdgeTex : false;
constant bool SC_USE_UV_TRANSFORM_InnerEdgeTex [[function_constant(12)]];
constant bool SC_USE_UV_TRANSFORM_InnerEdgeTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_InnerEdgeTex) ? SC_USE_UV_TRANSFORM_InnerEdgeTex : false;
constant bool SC_USE_UV_TRANSFORM_backCapTex [[function_constant(13)]];
constant bool SC_USE_UV_TRANSFORM_backCapTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_backCapTex) ? SC_USE_UV_TRANSFORM_backCapTex : false;
constant bool SC_USE_UV_TRANSFORM_frontCapTex [[function_constant(14)]];
constant bool SC_USE_UV_TRANSFORM_frontCapTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_frontCapTex) ? SC_USE_UV_TRANSFORM_frontCapTex : false;
constant bool SC_USE_UV_TRANSFORM_intensityTexture [[function_constant(15)]];
constant bool SC_USE_UV_TRANSFORM_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_intensityTexture) ? SC_USE_UV_TRANSFORM_intensityTexture : false;
constant bool SC_USE_UV_TRANSFORM_outerEdgeTex [[function_constant(16)]];
constant bool SC_USE_UV_TRANSFORM_outerEdgeTex_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_outerEdgeTex) ? SC_USE_UV_TRANSFORM_outerEdgeTex : false;
constant bool backCapPBR [[function_constant(17)]];
constant bool backCapPBR_tmp = is_function_constant_defined(backCapPBR) ? backCapPBR : false;
constant bool backCapTexHasSwappedViews [[function_constant(18)]];
constant bool backCapTexHasSwappedViews_tmp = is_function_constant_defined(backCapTexHasSwappedViews) ? backCapTexHasSwappedViews : false;
constant bool frontCapPBR [[function_constant(19)]];
constant bool frontCapPBR_tmp = is_function_constant_defined(frontCapPBR) ? frontCapPBR : false;
constant bool frontCapTexHasSwappedViews [[function_constant(20)]];
constant bool frontCapTexHasSwappedViews_tmp = is_function_constant_defined(frontCapTexHasSwappedViews) ? frontCapTexHasSwappedViews : false;
constant bool innerEdgePBR [[function_constant(21)]];
constant bool innerEdgePBR_tmp = is_function_constant_defined(innerEdgePBR) ? innerEdgePBR : false;
constant bool intensityTextureHasSwappedViews [[function_constant(22)]];
constant bool intensityTextureHasSwappedViews_tmp = is_function_constant_defined(intensityTextureHasSwappedViews) ? intensityTextureHasSwappedViews : false;
constant bool outerEdgePBR [[function_constant(23)]];
constant bool outerEdgePBR_tmp = is_function_constant_defined(outerEdgePBR) ? outerEdgePBR : false;
constant bool outerEdgeTexHasSwappedViews [[function_constant(24)]];
constant bool outerEdgeTexHasSwappedViews_tmp = is_function_constant_defined(outerEdgeTexHasSwappedViews) ? outerEdgeTexHasSwappedViews : false;
constant bool sc_BlendMode_Custom [[function_constant(25)]];
constant bool sc_BlendMode_Custom_tmp = is_function_constant_defined(sc_BlendMode_Custom) ? sc_BlendMode_Custom : false;
constant bool sc_DepthOnly [[function_constant(26)]];
constant bool sc_DepthOnly_tmp = is_function_constant_defined(sc_DepthOnly) ? sc_DepthOnly : false;
constant bool sc_EnvmapDiffuseHasSwappedViews [[function_constant(27)]];
constant bool sc_EnvmapDiffuseHasSwappedViews_tmp = is_function_constant_defined(sc_EnvmapDiffuseHasSwappedViews) ? sc_EnvmapDiffuseHasSwappedViews : false;
constant bool sc_EnvmapSpecularHasSwappedViews [[function_constant(28)]];
constant bool sc_EnvmapSpecularHasSwappedViews_tmp = is_function_constant_defined(sc_EnvmapSpecularHasSwappedViews) ? sc_EnvmapSpecularHasSwappedViews : false;
constant bool sc_FramebufferFetch [[function_constant(29)]];
constant bool sc_FramebufferFetch_tmp = is_function_constant_defined(sc_FramebufferFetch) ? sc_FramebufferFetch : false;
constant bool sc_HasDiffuseEnvmap [[function_constant(30)]];
constant bool sc_HasDiffuseEnvmap_tmp = is_function_constant_defined(sc_HasDiffuseEnvmap) ? sc_HasDiffuseEnvmap : false;
constant bool sc_HasSpecularCubemap [[function_constant(31)]];
constant bool sc_HasSpecularCubemap_tmp = is_function_constant_defined(sc_HasSpecularCubemap) ? sc_HasSpecularCubemap : false;
constant bool sc_IsEditor [[function_constant(32)]];
constant bool sc_IsEditor_tmp = is_function_constant_defined(sc_IsEditor) ? sc_IsEditor : false;
constant bool sc_LightEstimation [[function_constant(33)]];
constant bool sc_LightEstimation_tmp = is_function_constant_defined(sc_LightEstimation) ? sc_LightEstimation : false;
constant bool sc_MotionVectorsPass [[function_constant(34)]];
constant bool sc_MotionVectorsPass_tmp = is_function_constant_defined(sc_MotionVectorsPass) ? sc_MotionVectorsPass : false;
constant bool sc_OutputBounds [[function_constant(35)]];
constant bool sc_OutputBounds_tmp = is_function_constant_defined(sc_OutputBounds) ? sc_OutputBounds : false;
constant bool sc_ProjectiveShadowsCaster [[function_constant(36)]];
constant bool sc_ProjectiveShadowsCaster_tmp = is_function_constant_defined(sc_ProjectiveShadowsCaster) ? sc_ProjectiveShadowsCaster : false;
constant bool sc_ProjectiveShadowsReceiver [[function_constant(37)]];
constant bool sc_ProjectiveShadowsReceiver_tmp = is_function_constant_defined(sc_ProjectiveShadowsReceiver) ? sc_ProjectiveShadowsReceiver : false;
constant bool sc_RayTracingCasterForceOpaque [[function_constant(38)]];
constant bool sc_RayTracingCasterForceOpaque_tmp = is_function_constant_defined(sc_RayTracingCasterForceOpaque) ? sc_RayTracingCasterForceOpaque : false;
constant bool sc_RayTracingGlobalIlluminationHasSwappedViews [[function_constant(39)]];
constant bool sc_RayTracingGlobalIlluminationHasSwappedViews_tmp = is_function_constant_defined(sc_RayTracingGlobalIlluminationHasSwappedViews) ? sc_RayTracingGlobalIlluminationHasSwappedViews : false;
constant bool sc_RayTracingReflectionsHasSwappedViews [[function_constant(40)]];
constant bool sc_RayTracingReflectionsHasSwappedViews_tmp = is_function_constant_defined(sc_RayTracingReflectionsHasSwappedViews) ? sc_RayTracingReflectionsHasSwappedViews : false;
constant bool sc_RayTracingShadowsHasSwappedViews [[function_constant(41)]];
constant bool sc_RayTracingShadowsHasSwappedViews_tmp = is_function_constant_defined(sc_RayTracingShadowsHasSwappedViews) ? sc_RayTracingShadowsHasSwappedViews : false;
constant bool sc_RenderAlphaToColor [[function_constant(42)]];
constant bool sc_RenderAlphaToColor_tmp = is_function_constant_defined(sc_RenderAlphaToColor) ? sc_RenderAlphaToColor : false;
constant bool sc_SSAOEnabled [[function_constant(43)]];
constant bool sc_SSAOEnabled_tmp = is_function_constant_defined(sc_SSAOEnabled) ? sc_SSAOEnabled : false;
constant bool sc_ScreenTextureHasSwappedViews [[function_constant(44)]];
constant bool sc_ScreenTextureHasSwappedViews_tmp = is_function_constant_defined(sc_ScreenTextureHasSwappedViews) ? sc_ScreenTextureHasSwappedViews : false;
constant bool sc_ShadowMapHardwarePCF [[function_constant(45)]];
constant bool sc_ShadowMapHardwarePCF_tmp = is_function_constant_defined(sc_ShadowMapHardwarePCF) ? sc_ShadowMapHardwarePCF : false;
constant bool sc_ShadowMapIsRandomSampling [[function_constant(46)]];
constant bool sc_ShadowMapIsRandomSampling_tmp = is_function_constant_defined(sc_ShadowMapIsRandomSampling) ? sc_ShadowMapIsRandomSampling : false;
constant bool sc_ShadowMapIsSoftShadow [[function_constant(47)]];
constant bool sc_ShadowMapIsSoftShadow_tmp = is_function_constant_defined(sc_ShadowMapIsSoftShadow) ? sc_ShadowMapIsSoftShadow : false;
constant bool sc_ShadowMapReceiver [[function_constant(48)]];
constant bool sc_ShadowMapReceiver_tmp = is_function_constant_defined(sc_ShadowMapReceiver) ? sc_ShadowMapReceiver : false;
constant bool sc_TAAEnabled [[function_constant(49)]];
constant bool sc_TAAEnabled_tmp = is_function_constant_defined(sc_TAAEnabled) ? sc_TAAEnabled : false;
constant bool sc_VertexBlendingUseNormals [[function_constant(50)]];
constant bool sc_VertexBlendingUseNormals_tmp = is_function_constant_defined(sc_VertexBlendingUseNormals) ? sc_VertexBlendingUseNormals : false;
constant bool sc_VertexBlending [[function_constant(51)]];
constant bool sc_VertexBlending_tmp = is_function_constant_defined(sc_VertexBlending) ? sc_VertexBlending : false;
constant bool sc_Voxelization [[function_constant(52)]];
constant bool sc_Voxelization_tmp = is_function_constant_defined(sc_Voxelization) ? sc_Voxelization : false;
constant int DROPLIST_BACK_CAP_MODE [[function_constant(53)]];
constant int DROPLIST_BACK_CAP_MODE_tmp = is_function_constant_defined(DROPLIST_BACK_CAP_MODE) ? DROPLIST_BACK_CAP_MODE : 0;
constant int DROPLIST_FRONT_CAP_MODE [[function_constant(54)]];
constant int DROPLIST_FRONT_CAP_MODE_tmp = is_function_constant_defined(DROPLIST_FRONT_CAP_MODE) ? DROPLIST_FRONT_CAP_MODE : 0;
constant int DROPLIST_INNER_EDGE_MODE [[function_constant(55)]];
constant int DROPLIST_INNER_EDGE_MODE_tmp = is_function_constant_defined(DROPLIST_INNER_EDGE_MODE) ? DROPLIST_INNER_EDGE_MODE : 0;
constant int DROPLIST_OUTER_EDGE_MODE [[function_constant(56)]];
constant int DROPLIST_OUTER_EDGE_MODE_tmp = is_function_constant_defined(DROPLIST_OUTER_EDGE_MODE) ? DROPLIST_OUTER_EDGE_MODE : 0;
constant int InnerEdgeTexLayout [[function_constant(57)]];
constant int InnerEdgeTexLayout_tmp = is_function_constant_defined(InnerEdgeTexLayout) ? InnerEdgeTexLayout : 0;
constant int SC_DEVICE_CLASS [[function_constant(58)]];
constant int SC_DEVICE_CLASS_tmp = is_function_constant_defined(SC_DEVICE_CLASS) ? SC_DEVICE_CLASS : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex [[function_constant(59)]];
constant int SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex) ? SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_backCapTex [[function_constant(60)]];
constant int SC_SOFTWARE_WRAP_MODE_U_backCapTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_backCapTex) ? SC_SOFTWARE_WRAP_MODE_U_backCapTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_frontCapTex [[function_constant(61)]];
constant int SC_SOFTWARE_WRAP_MODE_U_frontCapTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_frontCapTex) ? SC_SOFTWARE_WRAP_MODE_U_frontCapTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture [[function_constant(62)]];
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_U_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex [[function_constant(63)]];
constant int SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex) ? SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex [[function_constant(64)]];
constant int SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex) ? SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_backCapTex [[function_constant(65)]];
constant int SC_SOFTWARE_WRAP_MODE_V_backCapTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_backCapTex) ? SC_SOFTWARE_WRAP_MODE_V_backCapTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_frontCapTex [[function_constant(66)]];
constant int SC_SOFTWARE_WRAP_MODE_V_frontCapTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_frontCapTex) ? SC_SOFTWARE_WRAP_MODE_V_frontCapTex : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture [[function_constant(67)]];
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_V_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex [[function_constant(68)]];
constant int SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex) ? SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex : -1;
constant int backCapTexLayout [[function_constant(69)]];
constant int backCapTexLayout_tmp = is_function_constant_defined(backCapTexLayout) ? backCapTexLayout : 0;
constant int frontCapTexLayout [[function_constant(70)]];
constant int frontCapTexLayout_tmp = is_function_constant_defined(frontCapTexLayout) ? frontCapTexLayout : 0;
constant int intensityTextureLayout [[function_constant(71)]];
constant int intensityTextureLayout_tmp = is_function_constant_defined(intensityTextureLayout) ? intensityTextureLayout : 0;
constant int outerEdgeTexLayout [[function_constant(72)]];
constant int outerEdgeTexLayout_tmp = is_function_constant_defined(outerEdgeTexLayout) ? outerEdgeTexLayout : 0;
constant int sc_AmbientLightMode0 [[function_constant(73)]];
constant int sc_AmbientLightMode0_tmp = is_function_constant_defined(sc_AmbientLightMode0) ? sc_AmbientLightMode0 : 0;
constant int sc_AmbientLightMode1 [[function_constant(74)]];
constant int sc_AmbientLightMode1_tmp = is_function_constant_defined(sc_AmbientLightMode1) ? sc_AmbientLightMode1 : 0;
constant int sc_AmbientLightMode2 [[function_constant(75)]];
constant int sc_AmbientLightMode2_tmp = is_function_constant_defined(sc_AmbientLightMode2) ? sc_AmbientLightMode2 : 0;
constant int sc_AmbientLightMode_Constant [[function_constant(76)]];
constant int sc_AmbientLightMode_Constant_tmp = is_function_constant_defined(sc_AmbientLightMode_Constant) ? sc_AmbientLightMode_Constant : 0;
constant int sc_AmbientLightMode_EnvironmentMap [[function_constant(77)]];
constant int sc_AmbientLightMode_EnvironmentMap_tmp = is_function_constant_defined(sc_AmbientLightMode_EnvironmentMap) ? sc_AmbientLightMode_EnvironmentMap : 0;
constant int sc_AmbientLightMode_FromCamera [[function_constant(78)]];
constant int sc_AmbientLightMode_FromCamera_tmp = is_function_constant_defined(sc_AmbientLightMode_FromCamera) ? sc_AmbientLightMode_FromCamera : 0;
constant int sc_AmbientLightMode_SphericalHarmonics [[function_constant(79)]];
constant int sc_AmbientLightMode_SphericalHarmonics_tmp = is_function_constant_defined(sc_AmbientLightMode_SphericalHarmonics) ? sc_AmbientLightMode_SphericalHarmonics : 0;
constant int sc_AmbientLightsCount [[function_constant(80)]];
constant int sc_AmbientLightsCount_tmp = is_function_constant_defined(sc_AmbientLightsCount) ? sc_AmbientLightsCount : 0;
constant int sc_BlendMode [[function_constant(81)]];
constant int sc_BlendMode_tmp = is_function_constant_defined(sc_BlendMode) ? sc_BlendMode : 0;
constant int sc_DepthBufferMode [[function_constant(82)]];
constant int sc_DepthBufferMode_tmp = is_function_constant_defined(sc_DepthBufferMode) ? sc_DepthBufferMode : 0;
constant int sc_DirectionalLightsCount [[function_constant(83)]];
constant int sc_DirectionalLightsCount_tmp = is_function_constant_defined(sc_DirectionalLightsCount) ? sc_DirectionalLightsCount : 0;
constant int sc_EnvLightMode [[function_constant(84)]];
constant int sc_EnvLightMode_tmp = is_function_constant_defined(sc_EnvLightMode) ? sc_EnvLightMode : 0;
constant int sc_EnvmapDiffuseLayout [[function_constant(85)]];
constant int sc_EnvmapDiffuseLayout_tmp = is_function_constant_defined(sc_EnvmapDiffuseLayout) ? sc_EnvmapDiffuseLayout : 0;
constant int sc_EnvmapSpecularLayout [[function_constant(86)]];
constant int sc_EnvmapSpecularLayout_tmp = is_function_constant_defined(sc_EnvmapSpecularLayout) ? sc_EnvmapSpecularLayout : 0;
constant int sc_LightEstimationSGCount [[function_constant(87)]];
constant int sc_LightEstimationSGCount_tmp = is_function_constant_defined(sc_LightEstimationSGCount) ? sc_LightEstimationSGCount : 0;
constant int sc_PointLightsCount [[function_constant(88)]];
constant int sc_PointLightsCount_tmp = is_function_constant_defined(sc_PointLightsCount) ? sc_PointLightsCount : 0;
constant int sc_RayTracingGlobalIlluminationLayout [[function_constant(89)]];
constant int sc_RayTracingGlobalIlluminationLayout_tmp = is_function_constant_defined(sc_RayTracingGlobalIlluminationLayout) ? sc_RayTracingGlobalIlluminationLayout : 0;
constant int sc_RayTracingReflectionsLayout [[function_constant(90)]];
constant int sc_RayTracingReflectionsLayout_tmp = is_function_constant_defined(sc_RayTracingReflectionsLayout) ? sc_RayTracingReflectionsLayout : 0;
constant int sc_RayTracingShadowsLayout [[function_constant(91)]];
constant int sc_RayTracingShadowsLayout_tmp = is_function_constant_defined(sc_RayTracingShadowsLayout) ? sc_RayTracingShadowsLayout : 0;
constant int sc_RenderingSpace [[function_constant(92)]];
constant int sc_RenderingSpace_tmp = is_function_constant_defined(sc_RenderingSpace) ? sc_RenderingSpace : -1;
constant int sc_ScreenTextureLayout [[function_constant(93)]];
constant int sc_ScreenTextureLayout_tmp = is_function_constant_defined(sc_ScreenTextureLayout) ? sc_ScreenTextureLayout : 0;
constant int sc_ShaderCacheConstant [[function_constant(94)]];
constant int sc_ShaderCacheConstant_tmp = is_function_constant_defined(sc_ShaderCacheConstant) ? sc_ShaderCacheConstant : 0;
constant int sc_ShadowMapSampleCount [[function_constant(95)]];
constant int sc_ShadowMapSampleCount_tmp = is_function_constant_defined(sc_ShadowMapSampleCount) ? sc_ShadowMapSampleCount : 16;
constant int sc_SimulatedShadingRate [[function_constant(96)]];
constant int sc_SimulatedShadingRate_tmp = is_function_constant_defined(sc_SimulatedShadingRate) ? sc_SimulatedShadingRate : 0;
constant int sc_SkinBonesCount [[function_constant(97)]];
constant int sc_SkinBonesCount_tmp = is_function_constant_defined(sc_SkinBonesCount) ? sc_SkinBonesCount : 0;
constant int sc_SoftwareBlendMode [[function_constant(98)]];
constant int sc_SoftwareBlendMode_tmp = is_function_constant_defined(sc_SoftwareBlendMode) ? sc_SoftwareBlendMode : 0;
constant int sc_StereoRenderingMode [[function_constant(99)]];
constant int sc_StereoRenderingMode_tmp = is_function_constant_defined(sc_StereoRenderingMode) ? sc_StereoRenderingMode : 0;
constant int sc_StereoRendering_IsClipDistanceEnabled [[function_constant(100)]];
constant int sc_StereoRendering_IsClipDistanceEnabled_tmp = is_function_constant_defined(sc_StereoRendering_IsClipDistanceEnabled) ? sc_StereoRendering_IsClipDistanceEnabled : 0;

namespace SNAP_VS {
struct sc_Vertex_t
{
float4 position;
float3 normal;
float3 tangent;
float2 texture0;
float2 texture1;
};
struct sc_DrawCallUBO_obj
{
float4x4 sc_ModelMatrix;
float4x4 sc_ModelMatrixInverse;
float3x3 sc_NormalMatrix;
float sc_ShadowDensity;
float4 sc_ShadowColor;
float4x4 sc_ProjectorMatrix;
float4 weights0;
float4 weights1;
int sc_ViewMask;
};
struct ShadowMapParams_t
{
float4x4 params;
float4x4 lightSpaceMatrix;
float4x4 invLightSpaceMatrix;
};
struct userUniformsObj
{
ShadowMapParams_t sc_ShadowMapParams[1];
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
float4 sc_ShadowMapTextureSize;
float4 voxelization_params_0;
float4 voxelization_params_frustum_lrbt;
float4 voxelization_params_frustum_nf;
float3 voxelization_params_camera_pos;
float4x4 sc_ModelMatrixVoxelization;
float correctedIntensity;
float3x3 intensityTextureTransform;
float4 intensityTextureUvMinMax;
float4 intensityTextureBorderColor;
int PreviewEnabled;
float alphaTestThreshold;
float3x3 backCapTexTransform;
float4 backCapTexUvMinMax;
float4 backCapTexBorderColor;
float2 backCapTexScale;
float2 backCapTexOffset;
float4 backCapStartingColor;
float4 backCapEndingColor;
float backCapGradientRamp;
float backCapMetallic;
float backCapRoughness;
float3x3 frontCapTexTransform;
float4 frontCapTexUvMinMax;
float4 frontCapTexBorderColor;
float2 frontCapTexScale;
float2 frontCapTexOffset;
float4 frontCapStartingColor;
float4 frontCapEndingColor;
float frontCapGradientRamp;
float frontCapMetallic;
float frontCapRoughness;
float3x3 outerEdgeTexTransform;
float4 outerEdgeTexUvMinMax;
float4 outerEdgeTexBorderColor;
float2 outerEdgeTexScale;
float2 outerEdgeTexOffset;
float4 outerEdgeStartingColor;
float4 outerEdgeEndingColor;
float outerEdgeGradientRamp;
float outerEdgeMetallic;
float outerRoughness;
float3x3 InnerEdgeTexTransform;
float4 InnerEdgeTexUvMinMax;
float4 InnerEdgeTexBorderColor;
float2 InnerEdgeTexScale;
float2 InnerEdgeTexOffset;
float4 InnerEdgeStartingColor;
float4 InnerEdgeEndingColor;
float InnerEdgeGradientRamp;
float InnerEdgeMetallic;
float InnerEdgeRoughness;
float Port_Input0_N143;
float Port_Input1_N143;
float Port_RangeMinA_N132;
float Port_RangeMaxA_N132;
float Port_RangeMinB_N132;
float Port_RangeMaxB_N132;
float2 Port_Import_N133;
float2 Port_Center_N134;
float2 Port_Import_N135;
float Port_RangeMinA_N164;
float Port_RangeMaxA_N164;
float Port_RangeMinB_N164;
float Port_RangeMaxB_N164;
float Port_Input1_N142;
float Port_Input2_N142;
float4 Port_Default_N146;
float Port_Opacity_N149;
float3 Port_Normal_N149;
float3 Port_Emissive_N149;
float3 Port_AO_N149;
float3 Port_SpecularAO_N149;
float Port_Input0_N112;
float Port_Input1_N112;
float Port_RangeMinA_N101;
float Port_RangeMaxA_N101;
float Port_RangeMinB_N101;
float Port_RangeMaxB_N101;
float2 Port_Import_N102;
float2 Port_Center_N103;
float2 Port_Import_N104;
float Port_RangeMinA_N160;
float Port_RangeMaxA_N160;
float Port_RangeMinB_N160;
float Port_RangeMaxB_N160;
float Port_Input1_N111;
float Port_Input2_N111;
float4 Port_Default_N010;
float Port_Opacity_N118;
float3 Port_Normal_N118;
float3 Port_Emissive_N118;
float3 Port_AO_N118;
float3 Port_SpecularAO_N118;
float Port_Input1_N054;
float Port_Input0_N066;
float Port_Input1_N066;
float Port_RangeMinA_N033;
float Port_RangeMaxA_N033;
float Port_RangeMinB_N033;
float Port_RangeMaxB_N033;
float2 Port_Import_N017;
float2 Port_Center_N047;
float2 Port_Import_N058;
float Port_RangeMinA_N153;
float Port_RangeMaxA_N153;
float Port_RangeMinB_N153;
float Port_RangeMaxB_N153;
float Port_Input1_N065;
float Port_Input2_N065;
float4 Port_Default_N046;
float Port_Opacity_N057;
float3 Port_Normal_N057;
float3 Port_Emissive_N057;
float3 Port_AO_N057;
float3 Port_SpecularAO_N057;
float Port_Input0_N035;
float Port_Input1_N035;
float Port_RangeMinA_N023;
float Port_RangeMaxA_N023;
float Port_RangeMinB_N023;
float Port_RangeMaxB_N023;
float2 Port_Import_N024;
float2 Port_Center_N025;
float2 Port_Import_N026;
float Port_RangeMinA_N155;
float Port_RangeMaxA_N155;
float Port_RangeMinB_N155;
float Port_RangeMaxB_N155;
float Port_Input1_N034;
float Port_Input2_N034;
float4 Port_Default_N077;
float Port_Opacity_N080;
float3 Port_Normal_N080;
float3 Port_Emissive_N080;
float3 Port_AO_N080;
float3 Port_SpecularAO_N080;
float Port_Input1_N043;
float Port_Input1_N014;
float depthRef;
};
struct sc_Camera_t
{
float3 position;
float aspect;
float2 clipPlanes;
};
struct sc_CameraUBO_obj
{
float4 sc_Time;
float4 sc_UniformConstants;
float4x4 sc_ViewProjectionMatrixArray[4];
float4x4 sc_ViewProjectionMatrixInverseArray[4];
float4x4 sc_ProjectionMatrixArray[4];
float4x4 sc_ProjectionMatrixInverseArray[4];
float4x4 sc_ViewMatrixArray[4];
float4x4 sc_ViewMatrixInverseArray[4];
float4x4 sc_PrevFrameViewProjectionMatrixArray[4];
float4 sc_CurrentRenderTargetDims;
float4 sc_WindowToViewportTransform;
float4 sc_StereoClipPlanes[2];
sc_Camera_t sc_Camera;
};
struct sc_Bone_t
{
float4 boneMatrix[3];
float4 normalMatrix[3];
};
struct sc_BonesUBO_obj
{
sc_Bone_t sc_Bones[1];
};
struct sc_RTCasterUBO_obj
{
uint4 sc_RayTracingCasterConfiguration;
uint4 sc_RayTracingCasterOffsetPNTC;
uint4 sc_RayTracingCasterOffsetTexture;
uint4 sc_RayTracingCasterFormatPNTC;
uint4 sc_RayTracingCasterFormatTexture;
};
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_PointLight_t
{
float falloffRangeSqr;
float falloffRangeNegInvSqrSqr;
float angleScale;
float angleOffset;
float3 direction;
float3 position;
float4 color;
int shadowMapParamsIndex;
};
struct sc_DirectionalLight_t
{
float3 direction;
float4 color;
int shadowMapParamsIndex;
};
struct sc_AmbientLight_t
{
float3 color;
float intensity;
};
struct sc_SphericalGaussianLight_t
{
float3 color;
float sharpness;
float3 axis;
};
struct sc_LightEstimationData_t
{
sc_SphericalGaussianLight_t sg[12];
float3 ambientLight;
};
struct sc_LightingUBO_obj
{
sc_PointLight_t sc_PointLights[5];
sc_DirectionalLight_t sc_DirectionalLights[3];
sc_AmbientLight_t sc_AmbientLights[3];
sc_LightEstimationData_t sc_LightEstimationData;
float3 sc_EnvmapRotation;
float2 sc_EnvmapRotationSinCos;
float sc_EnvmapExposure;
float3 sc_Sh[9];
float sc_ShIntensity;
float4 sc_EnvmapDiffuseSize;
float4 sc_EnvmapDiffuseDims;
float4 sc_EnvmapDiffuseView;
float4 sc_EnvmapSpecularSize;
float4 sc_EnvmapSpecularDims;
float4 sc_EnvmapSpecularView;
float4 sc_SpecularCubemapSize;
};
struct sc_RTReceiverUBO_obj
{
int sc_RayTracingReceiverEffectsMask;
float3 sc_RayTracingOriginScale;
uint sc_RayTracingReceiverMask;
float3 sc_RayTracingOriginOffset;
uint sc_RayTracingReceiverId;
};
struct sc_RayTracingCasterIndexBuffer_obj
{
uint sc_RayTracingCasterTriangles[1];
};
struct sc_RayTracingCasterVertexBuffer_obj
{
float sc_RayTracingCasterVertices[1];
};
struct sc_RayTracingCasterNonAnimatedVertexBuffer_obj
{
float sc_RayTracingCasterNonAnimatedVertices[1];
};
struct sc_Set0
{
const device sc_RayTracingCasterIndexBuffer_obj* sc_RayTracingCasterIndexBuffer [[id(0)]];
const device sc_RayTracingCasterVertexBuffer_obj* sc_RayTracingCasterVertexBuffer [[id(1)]];
const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj* sc_RayTracingCasterNonAnimatedVertexBuffer [[id(2)]];
constant userUniformsObj* UserUniforms [[id(3)]];
texture2d<float> InnerEdgeTex [[id(4)]];
texture2d<float> backCapTex [[id(5)]];
texture2d<float> frontCapTex [[id(6)]];
texture2d<float> intensityTexture [[id(7)]];
texture2d<float> outerEdgeTex [[id(8)]];
texture2d<float> sc_EnvmapDiffuse [[id(9)]];
texture2d<float> sc_EnvmapSpecular [[id(10)]];
texture2d<float> sc_RayTracingGlobalIllumination [[id(19)]];
texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric [[id(20)]];
texture2d<float> sc_RayTracingRayDirection [[id(21)]];
texture2d<float> sc_RayTracingReflections [[id(22)]];
texture2d<float> sc_RayTracingShadows [[id(23)]];
texture2d<float> sc_SSAOTexture [[id(24)]];
texture2d<float> sc_ScreenTexture [[id(25)]];
depth2d<float> sc_ShadowMapTexture [[id(27)]];
texture2d<float> sc_ShadowTexture [[id(28)]];
texturecube<float> sc_SpecularCubemap [[id(29)]];
sampler InnerEdgeTexSmpSC [[id(31)]];
sampler backCapTexSmpSC [[id(32)]];
sampler frontCapTexSmpSC [[id(33)]];
sampler intensityTextureSmpSC [[id(34)]];
sampler outerEdgeTexSmpSC [[id(35)]];
sampler sc_EnvmapDiffuseSmpSC [[id(36)]];
sampler sc_EnvmapSpecularSmpSC [[id(37)]];
sampler sc_RayTracingGlobalIlluminationSmpSC [[id(39)]];
sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC [[id(40)]];
sampler sc_RayTracingRayDirectionSmpSC [[id(41)]];
sampler sc_RayTracingReflectionsSmpSC [[id(42)]];
sampler sc_RayTracingShadowsSmpSC [[id(43)]];
sampler sc_SSAOTextureSmpSC [[id(44)]];
sampler sc_ScreenTextureSmpSC [[id(45)]];
sampler sc_ShadowMapTextureSmpSC [[id(47)]];
sampler sc_ShadowTextureSmpSC [[id(48)]];
sampler sc_SpecularCubemapSmpSC [[id(49)]];
};
struct sc_Set1
{
constant sc_LightingUBO_obj* sc_LightingUBO [[id(0)]];
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_RTReceiverUBO_obj* sc_RTReceiverUBO [[id(4)]];
constant sc_RTCasterUBO_obj* sc_RTCasterUBO [[id(5)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_vert_out
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTangent [[user(locn2)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
float2 varShadowTex [[user(locn7)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
float4 gl_Position [[position]];
};
struct main_vert_in
{
float4 position [[attribute(0)]];
float3 normal [[attribute(1)]];
float4 tangent [[attribute(2)]];
float2 texture0 [[attribute(3)]];
float2 texture1 [[attribute(4)]];
float4 boneData [[attribute(5)]];
float3 blendShape0Pos [[attribute(6)]];
float3 blendShape1Pos [[attribute(7)]];
float3 blendShape2Pos [[attribute(8)]];
float3 blendShape3Pos [[attribute(9)]];
float3 blendShape4Pos [[attribute(10)]];
float3 blendShape5Pos [[attribute(11)]];
float3 blendShape0Normal [[attribute(12)]];
float3 blendShape1Normal [[attribute(13)]];
float3 blendShape2Normal [[attribute(14)]];
float4 color [[attribute(18)]];
};
void sc_SetClipPosition(thread float4& clipPosition,thread uint& gl_InstanceIndex,thread float4& gl_Position,constant sc_DrawCallUBO_obj& sc_DrawCallUBO,constant sc_CameraUBO_obj& sc_CameraUBO,thread float& varClipDistance,thread int& varStereoViewID)
{
if (sc_ShaderCacheConstant_tmp!=0)
{
clipPosition.x+=(sc_CameraUBO.sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
if (sc_StereoRenderingMode_tmp>0)
{
if ((sc_DrawCallUBO.sc_ViewMask&(1<<(gl_InstanceIndex%2)))==0)
{
gl_Position=float4(0.0,0.0,-2.0,1.0);
return;
}
varStereoViewID=gl_InstanceIndex%2;
}
float4 param=clipPosition;
if (sc_StereoRenderingMode_tmp==1)
{
float l9_1=dot(param,sc_CameraUBO.sc_StereoClipPlanes[gl_InstanceIndex%2]);
float l9_2=l9_1;
if (sc_StereoRendering_IsClipDistanceEnabled_tmp==1)
{
}
else
{
varClipDistance=l9_2;
}
}
float4 fixedClipPosition=float4(clipPosition.x,-clipPosition.y,(clipPosition.z*0.5)+(clipPosition.w*0.5),clipPosition.w);
float4 param_1=fixedClipPosition;
gl_Position=param_1;
}
int sc_GetLocalInstanceID(thread uint& gl_InstanceIndex)
{
if (sc_StereoRenderingMode_tmp==1)
{
return gl_InstanceIndex/2;
}
else
{
return gl_InstanceIndex;
}
}
vertex main_vert_out main_vert(main_vert_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],uint gl_InstanceIndex [[instance_id]])
{
main_vert_out out={};
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 param=float4(in.position.xy,(*sc_set0.UserUniforms).depthRef+(1e-10*in.position.z),1.0+(1e-10*in.position.w));
sc_SetClipPosition(param,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
return out;
}
out.PreviewVertexColor=float4(0.5);
ssPreviewInfo PreviewInfo;
PreviewInfo.Color=float4(0.5);
PreviewInfo.Saved=false;
out.PreviewVertexSaved=0.0;
sc_Vertex_t l9_0;
l9_0.position=in.position;
l9_0.normal=in.normal;
l9_0.tangent=in.tangent.xyz;
l9_0.texture0=in.texture0;
l9_0.texture1=in.texture1;
sc_Vertex_t l9_1=l9_0;
sc_Vertex_t param_1=l9_1;
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_2=param_1;
param_1=l9_2;
}
sc_Vertex_t l9_3=param_1;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_4=l9_3;
float3 l9_5=in.blendShape0Pos;
float3 l9_6=in.blendShape0Normal;
float l9_7=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_8=l9_4;
float3 l9_9=l9_5;
float l9_10=l9_7;
float3 l9_11=l9_8.position.xyz+(l9_9*l9_10);
l9_8.position=float4(l9_11.x,l9_11.y,l9_11.z,l9_8.position.w);
l9_4=l9_8;
l9_4.normal+=(l9_6*l9_7);
l9_3=l9_4;
sc_Vertex_t l9_12=l9_3;
float3 l9_13=in.blendShape1Pos;
float3 l9_14=in.blendShape1Normal;
float l9_15=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_16=l9_12;
float3 l9_17=l9_13;
float l9_18=l9_15;
float3 l9_19=l9_16.position.xyz+(l9_17*l9_18);
l9_16.position=float4(l9_19.x,l9_19.y,l9_19.z,l9_16.position.w);
l9_12=l9_16;
l9_12.normal+=(l9_14*l9_15);
l9_3=l9_12;
sc_Vertex_t l9_20=l9_3;
float3 l9_21=in.blendShape2Pos;
float3 l9_22=in.blendShape2Normal;
float l9_23=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_24=l9_20;
float3 l9_25=l9_21;
float l9_26=l9_23;
float3 l9_27=l9_24.position.xyz+(l9_25*l9_26);
l9_24.position=float4(l9_27.x,l9_27.y,l9_27.z,l9_24.position.w);
l9_20=l9_24;
l9_20.normal+=(l9_22*l9_23);
l9_3=l9_20;
}
else
{
sc_Vertex_t l9_28=l9_3;
float3 l9_29=in.blendShape0Pos;
float l9_30=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_31=l9_28.position.xyz+(l9_29*l9_30);
l9_28.position=float4(l9_31.x,l9_31.y,l9_31.z,l9_28.position.w);
l9_3=l9_28;
sc_Vertex_t l9_32=l9_3;
float3 l9_33=in.blendShape1Pos;
float l9_34=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_35=l9_32.position.xyz+(l9_33*l9_34);
l9_32.position=float4(l9_35.x,l9_35.y,l9_35.z,l9_32.position.w);
l9_3=l9_32;
sc_Vertex_t l9_36=l9_3;
float3 l9_37=in.blendShape2Pos;
float l9_38=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_39=l9_36.position.xyz+(l9_37*l9_38);
l9_36.position=float4(l9_39.x,l9_39.y,l9_39.z,l9_36.position.w);
l9_3=l9_36;
sc_Vertex_t l9_40=l9_3;
float3 l9_41=in.blendShape3Pos;
float l9_42=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_43=l9_40.position.xyz+(l9_41*l9_42);
l9_40.position=float4(l9_43.x,l9_43.y,l9_43.z,l9_40.position.w);
l9_3=l9_40;
sc_Vertex_t l9_44=l9_3;
float3 l9_45=in.blendShape4Pos;
float l9_46=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_47=l9_44.position.xyz+(l9_45*l9_46);
l9_44.position=float4(l9_47.x,l9_47.y,l9_47.z,l9_44.position.w);
l9_3=l9_44;
sc_Vertex_t l9_48=l9_3;
float3 l9_49=in.blendShape5Pos;
float l9_50=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_51=l9_48.position.xyz+(l9_49*l9_50);
l9_48.position=float4(l9_51.x,l9_51.y,l9_51.z,l9_48.position.w);
l9_3=l9_48;
}
}
param_1=l9_3;
sc_Vertex_t l9_52=param_1;
float4 l9_53=l9_52.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_54=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_54=float4(1.0,fract(in.boneData.yzw));
l9_54.x-=dot(l9_54.yzw,float3(1.0));
}
float4 l9_55=l9_54;
float4 l9_56=l9_55;
int l9_57=int(in.boneData.x);
int l9_58=int(in.boneData.y);
int l9_59=int(in.boneData.z);
int l9_60=int(in.boneData.w);
int l9_61=l9_57;
float4 l9_62=l9_53;
float3 l9_63=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_64=l9_61;
float4 l9_65=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[0];
float4 l9_66=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[1];
float4 l9_67=(*sc_set2.sc_BonesUBO).sc_Bones[l9_64].boneMatrix[2];
float4 l9_68[3];
l9_68[0]=l9_65;
l9_68[1]=l9_66;
l9_68[2]=l9_67;
l9_63=float3(dot(l9_62,l9_68[0]),dot(l9_62,l9_68[1]),dot(l9_62,l9_68[2]));
}
else
{
l9_63=l9_62.xyz;
}
float3 l9_69=l9_63;
float3 l9_70=l9_69;
float l9_71=l9_56.x;
int l9_72=l9_58;
float4 l9_73=l9_53;
float3 l9_74=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_75=l9_72;
float4 l9_76=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[0];
float4 l9_77=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[1];
float4 l9_78=(*sc_set2.sc_BonesUBO).sc_Bones[l9_75].boneMatrix[2];
float4 l9_79[3];
l9_79[0]=l9_76;
l9_79[1]=l9_77;
l9_79[2]=l9_78;
l9_74=float3(dot(l9_73,l9_79[0]),dot(l9_73,l9_79[1]),dot(l9_73,l9_79[2]));
}
else
{
l9_74=l9_73.xyz;
}
float3 l9_80=l9_74;
float3 l9_81=l9_80;
float l9_82=l9_56.y;
int l9_83=l9_59;
float4 l9_84=l9_53;
float3 l9_85=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_86=l9_83;
float4 l9_87=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[0];
float4 l9_88=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[1];
float4 l9_89=(*sc_set2.sc_BonesUBO).sc_Bones[l9_86].boneMatrix[2];
float4 l9_90[3];
l9_90[0]=l9_87;
l9_90[1]=l9_88;
l9_90[2]=l9_89;
l9_85=float3(dot(l9_84,l9_90[0]),dot(l9_84,l9_90[1]),dot(l9_84,l9_90[2]));
}
else
{
l9_85=l9_84.xyz;
}
float3 l9_91=l9_85;
float3 l9_92=l9_91;
float l9_93=l9_56.z;
int l9_94=l9_60;
float4 l9_95=l9_53;
float3 l9_96=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_97=l9_94;
float4 l9_98=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[0];
float4 l9_99=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[1];
float4 l9_100=(*sc_set2.sc_BonesUBO).sc_Bones[l9_97].boneMatrix[2];
float4 l9_101[3];
l9_101[0]=l9_98;
l9_101[1]=l9_99;
l9_101[2]=l9_100;
l9_96=float3(dot(l9_95,l9_101[0]),dot(l9_95,l9_101[1]),dot(l9_95,l9_101[2]));
}
else
{
l9_96=l9_95.xyz;
}
float3 l9_102=l9_96;
float3 l9_103=(((l9_70*l9_71)+(l9_81*l9_82))+(l9_92*l9_93))+(l9_102*l9_56.w);
l9_53=float4(l9_103.x,l9_103.y,l9_103.z,l9_53.w);
}
l9_52.position=l9_53;
float3 l9_104=l9_52.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_105=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_105=float4(1.0,fract(in.boneData.yzw));
l9_105.x-=dot(l9_105.yzw,float3(1.0));
}
float4 l9_106=l9_105;
float4 l9_107=l9_106;
int l9_108=int(in.boneData.x);
int l9_109=int(in.boneData.y);
int l9_110=int(in.boneData.z);
int l9_111=int(in.boneData.w);
int l9_112=l9_108;
float3x3 l9_113=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_112].normalMatrix[2].xyz));
float3x3 l9_114=l9_113;
float3x3 l9_115=l9_114;
int l9_116=l9_109;
float3x3 l9_117=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_116].normalMatrix[2].xyz));
float3x3 l9_118=l9_117;
float3x3 l9_119=l9_118;
int l9_120=l9_110;
float3x3 l9_121=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_120].normalMatrix[2].xyz));
float3x3 l9_122=l9_121;
float3x3 l9_123=l9_122;
int l9_124=l9_111;
float3x3 l9_125=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_124].normalMatrix[2].xyz));
float3x3 l9_126=l9_125;
float3x3 l9_127=l9_126;
l9_104=((((l9_115*l9_104)*l9_107.x)+((l9_119*l9_104)*l9_107.y))+((l9_123*l9_104)*l9_107.z))+((l9_127*l9_104)*l9_107.w);
}
l9_52.normal=l9_104;
float3 l9_128=l9_52.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_129=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_129=float4(1.0,fract(in.boneData.yzw));
l9_129.x-=dot(l9_129.yzw,float3(1.0));
}
float4 l9_130=l9_129;
float4 l9_131=l9_130;
int l9_132=int(in.boneData.x);
int l9_133=int(in.boneData.y);
int l9_134=int(in.boneData.z);
int l9_135=int(in.boneData.w);
int l9_136=l9_132;
float3x3 l9_137=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_136].normalMatrix[2].xyz));
float3x3 l9_138=l9_137;
float3x3 l9_139=l9_138;
int l9_140=l9_133;
float3x3 l9_141=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_140].normalMatrix[2].xyz));
float3x3 l9_142=l9_141;
float3x3 l9_143=l9_142;
int l9_144=l9_134;
float3x3 l9_145=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_144].normalMatrix[2].xyz));
float3x3 l9_146=l9_145;
float3x3 l9_147=l9_146;
int l9_148=l9_135;
float3x3 l9_149=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_148].normalMatrix[2].xyz));
float3x3 l9_150=l9_149;
float3x3 l9_151=l9_150;
l9_128=((((l9_139*l9_128)*l9_131.x)+((l9_143*l9_128)*l9_131.y))+((l9_147*l9_128)*l9_131.z))+((l9_151*l9_128)*l9_131.w);
}
l9_52.tangent=l9_128;
param_1=l9_52;
if (sc_RenderingSpace_tmp==3)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==4)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
out.varPosAndMotion=float4(param_1.position.xyz.x,param_1.position.xyz.y,param_1.position.xyz.z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param_1.normal.x,param_1.normal.y,param_1.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param_1.tangent.x,param_1.tangent.y,param_1.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
float3 l9_152=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*param_1.position).xyz;
out.varPosAndMotion=float4(l9_152.x,l9_152.y,l9_152.z,out.varPosAndMotion.w);
float3 l9_153=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param_1.normal;
out.varNormalAndMotion=float4(l9_153.x,l9_153.y,l9_153.z,out.varNormalAndMotion.w);
float3 l9_154=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param_1.tangent;
out.varTangent=float4(l9_154.x,l9_154.y,l9_154.z,out.varTangent.w);
}
}
}
}
if ((*sc_set0.UserUniforms).PreviewEnabled==1)
{
param_1.texture0.x=1.0-param_1.texture0.x;
}
sc_Vertex_t v=param_1;
float3 WorldPosition=out.varPosAndMotion.xyz;
float3 WorldNormal=out.varNormalAndMotion.xyz;
float3 WorldTangent=out.varTangent.xyz;
if ((*sc_set0.UserUniforms).PreviewEnabled==1)
{
WorldPosition=out.varPosAndMotion.xyz;
WorldNormal=out.varNormalAndMotion.xyz;
WorldTangent=out.varTangent.xyz;
}
sc_Vertex_t param_2=v;
float3 param_3=WorldPosition;
float3 param_4=WorldNormal;
float3 param_5=WorldTangent;
float4 param_6=v.position;
out.varPosAndMotion=float4(param_3.x,param_3.y,param_3.z,out.varPosAndMotion.w);
float3 l9_155=normalize(param_4);
out.varNormalAndMotion=float4(l9_155.x,l9_155.y,l9_155.z,out.varNormalAndMotion.w);
float3 l9_156=normalize(param_5);
out.varTangent=float4(l9_156.x,l9_156.y,l9_156.z,out.varTangent.w);
out.varTangent.w=in.tangent.w;
float4 l9_157=float4(0.0);
if (sc_RenderingSpace_tmp==3)
{
l9_157=param_6;
}
else
{
if (sc_RenderingSpace_tmp==4)
{
int l9_158=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_158=0;
}
else
{
l9_158=gl_InstanceIndex%2;
}
int l9_159=l9_158;
l9_157=(((*sc_set1.sc_CameraUBO).sc_ViewMatrixArray[l9_159]*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix)*param_2.position)*float4(1.0/(*sc_set1.sc_CameraUBO).sc_Camera.aspect,1.0,1.0,1.0);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
int l9_160=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_160=0;
}
else
{
l9_160=gl_InstanceIndex%2;
}
int l9_161=l9_160;
l9_157=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_161]*float4(out.varPosAndMotion.xyz,1.0);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
int l9_162=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_162=0;
}
else
{
l9_162=gl_InstanceIndex%2;
}
int l9_163=l9_162;
l9_157=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_163]*float4(out.varPosAndMotion.xyz,1.0);
}
}
}
}
out.varTex01=float4(param_2.texture0,param_2.texture1);
if ((int(sc_ProjectiveShadowsReceiver_tmp)!=0))
{
float4 l9_164=param_2.position;
float4 l9_165=l9_164;
if (sc_RenderingSpace_tmp==1)
{
l9_165=(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*l9_164;
}
float4 l9_166=(*sc_set2.sc_DrawCallUBO).sc_ProjectorMatrix*l9_165;
float2 l9_167=((l9_166.xy/float2(l9_166.w))*0.5)+float2(0.5);
out.varShadowTex=l9_167;
}
float4 l9_168=l9_157;
if (sc_DepthBufferMode_tmp==1)
{
int l9_169=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_169=0;
}
else
{
l9_169=gl_InstanceIndex%2;
}
int l9_170=l9_169;
if ((*sc_set1.sc_CameraUBO).sc_ProjectionMatrixArray[l9_170][2].w!=0.0)
{
float l9_171=2.0/log2((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.y+1.0);
l9_168.z=((log2(fast::max((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.x,1.0+l9_168.w))*l9_171)-1.0)*l9_168.w;
}
}
float4 l9_172=l9_168;
l9_157=l9_172;
float4 l9_173=l9_157;
if ((int(sc_TAAEnabled_tmp)!=0))
{
float2 l9_174=l9_173.xy+((*sc_set0.UserUniforms).sc_TAAJitterOffset*l9_173.w);
l9_173=float4(l9_174.x,l9_174.y,l9_173.z,l9_173.w);
}
float4 l9_175=l9_173;
l9_157=l9_175;
float4 l9_176=l9_157;
sc_SetClipPosition(l9_176,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_177=param_2;
sc_Vertex_t l9_178=l9_177;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_179=l9_178;
float3 l9_180=in.blendShape0Pos;
float3 l9_181=in.blendShape0Normal;
float l9_182=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_183=l9_179;
float3 l9_184=l9_180;
float l9_185=l9_182;
float3 l9_186=l9_183.position.xyz+(l9_184*l9_185);
l9_183.position=float4(l9_186.x,l9_186.y,l9_186.z,l9_183.position.w);
l9_179=l9_183;
l9_179.normal+=(l9_181*l9_182);
l9_178=l9_179;
sc_Vertex_t l9_187=l9_178;
float3 l9_188=in.blendShape1Pos;
float3 l9_189=in.blendShape1Normal;
float l9_190=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_191=l9_187;
float3 l9_192=l9_188;
float l9_193=l9_190;
float3 l9_194=l9_191.position.xyz+(l9_192*l9_193);
l9_191.position=float4(l9_194.x,l9_194.y,l9_194.z,l9_191.position.w);
l9_187=l9_191;
l9_187.normal+=(l9_189*l9_190);
l9_178=l9_187;
sc_Vertex_t l9_195=l9_178;
float3 l9_196=in.blendShape2Pos;
float3 l9_197=in.blendShape2Normal;
float l9_198=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_199=l9_195;
float3 l9_200=l9_196;
float l9_201=l9_198;
float3 l9_202=l9_199.position.xyz+(l9_200*l9_201);
l9_199.position=float4(l9_202.x,l9_202.y,l9_202.z,l9_199.position.w);
l9_195=l9_199;
l9_195.normal+=(l9_197*l9_198);
l9_178=l9_195;
}
else
{
sc_Vertex_t l9_203=l9_178;
float3 l9_204=in.blendShape0Pos;
float l9_205=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_206=l9_203.position.xyz+(l9_204*l9_205);
l9_203.position=float4(l9_206.x,l9_206.y,l9_206.z,l9_203.position.w);
l9_178=l9_203;
sc_Vertex_t l9_207=l9_178;
float3 l9_208=in.blendShape1Pos;
float l9_209=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_210=l9_207.position.xyz+(l9_208*l9_209);
l9_207.position=float4(l9_210.x,l9_210.y,l9_210.z,l9_207.position.w);
l9_178=l9_207;
sc_Vertex_t l9_211=l9_178;
float3 l9_212=in.blendShape2Pos;
float l9_213=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_214=l9_211.position.xyz+(l9_212*l9_213);
l9_211.position=float4(l9_214.x,l9_214.y,l9_214.z,l9_211.position.w);
l9_178=l9_211;
sc_Vertex_t l9_215=l9_178;
float3 l9_216=in.blendShape3Pos;
float l9_217=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_218=l9_215.position.xyz+(l9_216*l9_217);
l9_215.position=float4(l9_218.x,l9_218.y,l9_218.z,l9_215.position.w);
l9_178=l9_215;
sc_Vertex_t l9_219=l9_178;
float3 l9_220=in.blendShape4Pos;
float l9_221=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_222=l9_219.position.xyz+(l9_220*l9_221);
l9_219.position=float4(l9_222.x,l9_222.y,l9_222.z,l9_219.position.w);
l9_178=l9_219;
sc_Vertex_t l9_223=l9_178;
float3 l9_224=in.blendShape5Pos;
float l9_225=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_226=l9_223.position.xyz+(l9_224*l9_225);
l9_223.position=float4(l9_226.x,l9_226.y,l9_226.z,l9_223.position.w);
l9_178=l9_223;
}
}
l9_177=l9_178;
sc_Vertex_t l9_227=l9_177;
float4 l9_228=l9_227.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_229=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_229=float4(1.0,fract(in.boneData.yzw));
l9_229.x-=dot(l9_229.yzw,float3(1.0));
}
float4 l9_230=l9_229;
float4 l9_231=l9_230;
int l9_232=int(in.boneData.x);
int l9_233=int(in.boneData.y);
int l9_234=int(in.boneData.z);
int l9_235=int(in.boneData.w);
int l9_236=l9_232;
float4 l9_237=l9_228;
float3 l9_238=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_239=l9_236;
float4 l9_240=(*sc_set2.sc_BonesUBO).sc_Bones[l9_239].boneMatrix[0];
float4 l9_241=(*sc_set2.sc_BonesUBO).sc_Bones[l9_239].boneMatrix[1];
float4 l9_242=(*sc_set2.sc_BonesUBO).sc_Bones[l9_239].boneMatrix[2];
float4 l9_243[3];
l9_243[0]=l9_240;
l9_243[1]=l9_241;
l9_243[2]=l9_242;
l9_238=float3(dot(l9_237,l9_243[0]),dot(l9_237,l9_243[1]),dot(l9_237,l9_243[2]));
}
else
{
l9_238=l9_237.xyz;
}
float3 l9_244=l9_238;
float3 l9_245=l9_244;
float l9_246=l9_231.x;
int l9_247=l9_233;
float4 l9_248=l9_228;
float3 l9_249=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_250=l9_247;
float4 l9_251=(*sc_set2.sc_BonesUBO).sc_Bones[l9_250].boneMatrix[0];
float4 l9_252=(*sc_set2.sc_BonesUBO).sc_Bones[l9_250].boneMatrix[1];
float4 l9_253=(*sc_set2.sc_BonesUBO).sc_Bones[l9_250].boneMatrix[2];
float4 l9_254[3];
l9_254[0]=l9_251;
l9_254[1]=l9_252;
l9_254[2]=l9_253;
l9_249=float3(dot(l9_248,l9_254[0]),dot(l9_248,l9_254[1]),dot(l9_248,l9_254[2]));
}
else
{
l9_249=l9_248.xyz;
}
float3 l9_255=l9_249;
float3 l9_256=l9_255;
float l9_257=l9_231.y;
int l9_258=l9_234;
float4 l9_259=l9_228;
float3 l9_260=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_261=l9_258;
float4 l9_262=(*sc_set2.sc_BonesUBO).sc_Bones[l9_261].boneMatrix[0];
float4 l9_263=(*sc_set2.sc_BonesUBO).sc_Bones[l9_261].boneMatrix[1];
float4 l9_264=(*sc_set2.sc_BonesUBO).sc_Bones[l9_261].boneMatrix[2];
float4 l9_265[3];
l9_265[0]=l9_262;
l9_265[1]=l9_263;
l9_265[2]=l9_264;
l9_260=float3(dot(l9_259,l9_265[0]),dot(l9_259,l9_265[1]),dot(l9_259,l9_265[2]));
}
else
{
l9_260=l9_259.xyz;
}
float3 l9_266=l9_260;
float3 l9_267=l9_266;
float l9_268=l9_231.z;
int l9_269=l9_235;
float4 l9_270=l9_228;
float3 l9_271=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_272=l9_269;
float4 l9_273=(*sc_set2.sc_BonesUBO).sc_Bones[l9_272].boneMatrix[0];
float4 l9_274=(*sc_set2.sc_BonesUBO).sc_Bones[l9_272].boneMatrix[1];
float4 l9_275=(*sc_set2.sc_BonesUBO).sc_Bones[l9_272].boneMatrix[2];
float4 l9_276[3];
l9_276[0]=l9_273;
l9_276[1]=l9_274;
l9_276[2]=l9_275;
l9_271=float3(dot(l9_270,l9_276[0]),dot(l9_270,l9_276[1]),dot(l9_270,l9_276[2]));
}
else
{
l9_271=l9_270.xyz;
}
float3 l9_277=l9_271;
float3 l9_278=(((l9_245*l9_246)+(l9_256*l9_257))+(l9_267*l9_268))+(l9_277*l9_231.w);
l9_228=float4(l9_278.x,l9_278.y,l9_278.z,l9_228.w);
}
l9_227.position=l9_228;
float3 l9_279=l9_227.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_280=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_280=float4(1.0,fract(in.boneData.yzw));
l9_280.x-=dot(l9_280.yzw,float3(1.0));
}
float4 l9_281=l9_280;
float4 l9_282=l9_281;
int l9_283=int(in.boneData.x);
int l9_284=int(in.boneData.y);
int l9_285=int(in.boneData.z);
int l9_286=int(in.boneData.w);
int l9_287=l9_283;
float3x3 l9_288=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_287].normalMatrix[2].xyz));
float3x3 l9_289=l9_288;
float3x3 l9_290=l9_289;
int l9_291=l9_284;
float3x3 l9_292=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_291].normalMatrix[2].xyz));
float3x3 l9_293=l9_292;
float3x3 l9_294=l9_293;
int l9_295=l9_285;
float3x3 l9_296=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_295].normalMatrix[2].xyz));
float3x3 l9_297=l9_296;
float3x3 l9_298=l9_297;
int l9_299=l9_286;
float3x3 l9_300=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_299].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_299].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_299].normalMatrix[2].xyz));
float3x3 l9_301=l9_300;
float3x3 l9_302=l9_301;
l9_279=((((l9_290*l9_279)*l9_282.x)+((l9_294*l9_279)*l9_282.y))+((l9_298*l9_279)*l9_282.z))+((l9_302*l9_279)*l9_282.w);
}
l9_227.normal=l9_279;
float3 l9_303=l9_227.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_304=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_304=float4(1.0,fract(in.boneData.yzw));
l9_304.x-=dot(l9_304.yzw,float3(1.0));
}
float4 l9_305=l9_304;
float4 l9_306=l9_305;
int l9_307=int(in.boneData.x);
int l9_308=int(in.boneData.y);
int l9_309=int(in.boneData.z);
int l9_310=int(in.boneData.w);
int l9_311=l9_307;
float3x3 l9_312=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_311].normalMatrix[2].xyz));
float3x3 l9_313=l9_312;
float3x3 l9_314=l9_313;
int l9_315=l9_308;
float3x3 l9_316=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_315].normalMatrix[2].xyz));
float3x3 l9_317=l9_316;
float3x3 l9_318=l9_317;
int l9_319=l9_309;
float3x3 l9_320=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_319].normalMatrix[2].xyz));
float3x3 l9_321=l9_320;
float3x3 l9_322=l9_321;
int l9_323=l9_310;
float3x3 l9_324=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_323].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_323].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_323].normalMatrix[2].xyz));
float3x3 l9_325=l9_324;
float3x3 l9_326=l9_325;
l9_303=((((l9_314*l9_303)*l9_306.x)+((l9_318*l9_303)*l9_306.y))+((l9_322*l9_303)*l9_306.z))+((l9_326*l9_303)*l9_306.w);
}
l9_227.tangent=l9_303;
l9_177=l9_227;
float l9_327=(*sc_set0.UserUniforms).voxelization_params_0.y;
float l9_328=(*sc_set0.UserUniforms).voxelization_params_0.z;
float l9_329=(*sc_set0.UserUniforms).voxelization_params_0.w;
float l9_330=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_331=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_332=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_333=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_334=(*sc_set0.UserUniforms).voxelization_params_frustum_nf.x;
float l9_335=(*sc_set0.UserUniforms).voxelization_params_frustum_nf.y;
float3 l9_336=(*sc_set0.UserUniforms).voxelization_params_camera_pos;
float l9_337=l9_327/l9_328;
int l9_338=sc_GetLocalInstanceID(gl_InstanceIndex);
l9_177.position=(*sc_set0.UserUniforms).sc_ModelMatrixVoxelization*l9_177.position;
float3 l9_339=l9_177.position.xyz;
float3 l9_340=float3(float(l9_338%int(l9_329))*l9_327,float(l9_338/int(l9_329))*l9_327,(float(l9_338)*l9_337)+l9_334);
float3 l9_341=l9_339+l9_340;
float4 l9_342=float4(l9_341-l9_336,1.0);
float l9_343=l9_330;
float l9_344=l9_331;
float l9_345=l9_332;
float l9_346=l9_333;
float l9_347=l9_334;
float l9_348=l9_335;
float4x4 l9_349=float4x4(float4(2.0/(l9_344-l9_343),0.0,0.0,(-(l9_344+l9_343))/(l9_344-l9_343)),float4(0.0,2.0/(l9_346-l9_345),0.0,(-(l9_346+l9_345))/(l9_346-l9_345)),float4(0.0,0.0,(-2.0)/(l9_348-l9_347),(-(l9_348+l9_347))/(l9_348-l9_347)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_350=l9_349;
float4 l9_351=l9_350*l9_342;
l9_351.w=1.0;
out.varScreenPos=l9_351;
float4 l9_352=l9_351*1.0;
sc_SetClipPosition(l9_352,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_2=l9_177;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
sc_Vertex_t l9_353=param_2;
sc_Vertex_t l9_354=l9_353;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_355=l9_354;
float3 l9_356=in.blendShape0Pos;
float3 l9_357=in.blendShape0Normal;
float l9_358=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_359=l9_355;
float3 l9_360=l9_356;
float l9_361=l9_358;
float3 l9_362=l9_359.position.xyz+(l9_360*l9_361);
l9_359.position=float4(l9_362.x,l9_362.y,l9_362.z,l9_359.position.w);
l9_355=l9_359;
l9_355.normal+=(l9_357*l9_358);
l9_354=l9_355;
sc_Vertex_t l9_363=l9_354;
float3 l9_364=in.blendShape1Pos;
float3 l9_365=in.blendShape1Normal;
float l9_366=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_367=l9_363;
float3 l9_368=l9_364;
float l9_369=l9_366;
float3 l9_370=l9_367.position.xyz+(l9_368*l9_369);
l9_367.position=float4(l9_370.x,l9_370.y,l9_370.z,l9_367.position.w);
l9_363=l9_367;
l9_363.normal+=(l9_365*l9_366);
l9_354=l9_363;
sc_Vertex_t l9_371=l9_354;
float3 l9_372=in.blendShape2Pos;
float3 l9_373=in.blendShape2Normal;
float l9_374=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_375=l9_371;
float3 l9_376=l9_372;
float l9_377=l9_374;
float3 l9_378=l9_375.position.xyz+(l9_376*l9_377);
l9_375.position=float4(l9_378.x,l9_378.y,l9_378.z,l9_375.position.w);
l9_371=l9_375;
l9_371.normal+=(l9_373*l9_374);
l9_354=l9_371;
}
else
{
sc_Vertex_t l9_379=l9_354;
float3 l9_380=in.blendShape0Pos;
float l9_381=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_382=l9_379.position.xyz+(l9_380*l9_381);
l9_379.position=float4(l9_382.x,l9_382.y,l9_382.z,l9_379.position.w);
l9_354=l9_379;
sc_Vertex_t l9_383=l9_354;
float3 l9_384=in.blendShape1Pos;
float l9_385=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_386=l9_383.position.xyz+(l9_384*l9_385);
l9_383.position=float4(l9_386.x,l9_386.y,l9_386.z,l9_383.position.w);
l9_354=l9_383;
sc_Vertex_t l9_387=l9_354;
float3 l9_388=in.blendShape2Pos;
float l9_389=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_390=l9_387.position.xyz+(l9_388*l9_389);
l9_387.position=float4(l9_390.x,l9_390.y,l9_390.z,l9_387.position.w);
l9_354=l9_387;
sc_Vertex_t l9_391=l9_354;
float3 l9_392=in.blendShape3Pos;
float l9_393=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_394=l9_391.position.xyz+(l9_392*l9_393);
l9_391.position=float4(l9_394.x,l9_394.y,l9_394.z,l9_391.position.w);
l9_354=l9_391;
sc_Vertex_t l9_395=l9_354;
float3 l9_396=in.blendShape4Pos;
float l9_397=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_398=l9_395.position.xyz+(l9_396*l9_397);
l9_395.position=float4(l9_398.x,l9_398.y,l9_398.z,l9_395.position.w);
l9_354=l9_395;
sc_Vertex_t l9_399=l9_354;
float3 l9_400=in.blendShape5Pos;
float l9_401=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_402=l9_399.position.xyz+(l9_400*l9_401);
l9_399.position=float4(l9_402.x,l9_402.y,l9_402.z,l9_399.position.w);
l9_354=l9_399;
}
}
l9_353=l9_354;
sc_Vertex_t l9_403=l9_353;
float4 l9_404=l9_403.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_405=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_405=float4(1.0,fract(in.boneData.yzw));
l9_405.x-=dot(l9_405.yzw,float3(1.0));
}
float4 l9_406=l9_405;
float4 l9_407=l9_406;
int l9_408=int(in.boneData.x);
int l9_409=int(in.boneData.y);
int l9_410=int(in.boneData.z);
int l9_411=int(in.boneData.w);
int l9_412=l9_408;
float4 l9_413=l9_404;
float3 l9_414=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_415=l9_412;
float4 l9_416=(*sc_set2.sc_BonesUBO).sc_Bones[l9_415].boneMatrix[0];
float4 l9_417=(*sc_set2.sc_BonesUBO).sc_Bones[l9_415].boneMatrix[1];
float4 l9_418=(*sc_set2.sc_BonesUBO).sc_Bones[l9_415].boneMatrix[2];
float4 l9_419[3];
l9_419[0]=l9_416;
l9_419[1]=l9_417;
l9_419[2]=l9_418;
l9_414=float3(dot(l9_413,l9_419[0]),dot(l9_413,l9_419[1]),dot(l9_413,l9_419[2]));
}
else
{
l9_414=l9_413.xyz;
}
float3 l9_420=l9_414;
float3 l9_421=l9_420;
float l9_422=l9_407.x;
int l9_423=l9_409;
float4 l9_424=l9_404;
float3 l9_425=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_426=l9_423;
float4 l9_427=(*sc_set2.sc_BonesUBO).sc_Bones[l9_426].boneMatrix[0];
float4 l9_428=(*sc_set2.sc_BonesUBO).sc_Bones[l9_426].boneMatrix[1];
float4 l9_429=(*sc_set2.sc_BonesUBO).sc_Bones[l9_426].boneMatrix[2];
float4 l9_430[3];
l9_430[0]=l9_427;
l9_430[1]=l9_428;
l9_430[2]=l9_429;
l9_425=float3(dot(l9_424,l9_430[0]),dot(l9_424,l9_430[1]),dot(l9_424,l9_430[2]));
}
else
{
l9_425=l9_424.xyz;
}
float3 l9_431=l9_425;
float3 l9_432=l9_431;
float l9_433=l9_407.y;
int l9_434=l9_410;
float4 l9_435=l9_404;
float3 l9_436=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_437=l9_434;
float4 l9_438=(*sc_set2.sc_BonesUBO).sc_Bones[l9_437].boneMatrix[0];
float4 l9_439=(*sc_set2.sc_BonesUBO).sc_Bones[l9_437].boneMatrix[1];
float4 l9_440=(*sc_set2.sc_BonesUBO).sc_Bones[l9_437].boneMatrix[2];
float4 l9_441[3];
l9_441[0]=l9_438;
l9_441[1]=l9_439;
l9_441[2]=l9_440;
l9_436=float3(dot(l9_435,l9_441[0]),dot(l9_435,l9_441[1]),dot(l9_435,l9_441[2]));
}
else
{
l9_436=l9_435.xyz;
}
float3 l9_442=l9_436;
float3 l9_443=l9_442;
float l9_444=l9_407.z;
int l9_445=l9_411;
float4 l9_446=l9_404;
float3 l9_447=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_448=l9_445;
float4 l9_449=(*sc_set2.sc_BonesUBO).sc_Bones[l9_448].boneMatrix[0];
float4 l9_450=(*sc_set2.sc_BonesUBO).sc_Bones[l9_448].boneMatrix[1];
float4 l9_451=(*sc_set2.sc_BonesUBO).sc_Bones[l9_448].boneMatrix[2];
float4 l9_452[3];
l9_452[0]=l9_449;
l9_452[1]=l9_450;
l9_452[2]=l9_451;
l9_447=float3(dot(l9_446,l9_452[0]),dot(l9_446,l9_452[1]),dot(l9_446,l9_452[2]));
}
else
{
l9_447=l9_446.xyz;
}
float3 l9_453=l9_447;
float3 l9_454=(((l9_421*l9_422)+(l9_432*l9_433))+(l9_443*l9_444))+(l9_453*l9_407.w);
l9_404=float4(l9_454.x,l9_454.y,l9_454.z,l9_404.w);
}
l9_403.position=l9_404;
float3 l9_455=l9_403.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_456=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_456=float4(1.0,fract(in.boneData.yzw));
l9_456.x-=dot(l9_456.yzw,float3(1.0));
}
float4 l9_457=l9_456;
float4 l9_458=l9_457;
int l9_459=int(in.boneData.x);
int l9_460=int(in.boneData.y);
int l9_461=int(in.boneData.z);
int l9_462=int(in.boneData.w);
int l9_463=l9_459;
float3x3 l9_464=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_463].normalMatrix[2].xyz));
float3x3 l9_465=l9_464;
float3x3 l9_466=l9_465;
int l9_467=l9_460;
float3x3 l9_468=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_467].normalMatrix[2].xyz));
float3x3 l9_469=l9_468;
float3x3 l9_470=l9_469;
int l9_471=l9_461;
float3x3 l9_472=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_471].normalMatrix[2].xyz));
float3x3 l9_473=l9_472;
float3x3 l9_474=l9_473;
int l9_475=l9_462;
float3x3 l9_476=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_475].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_475].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_475].normalMatrix[2].xyz));
float3x3 l9_477=l9_476;
float3x3 l9_478=l9_477;
l9_455=((((l9_466*l9_455)*l9_458.x)+((l9_470*l9_455)*l9_458.y))+((l9_474*l9_455)*l9_458.z))+((l9_478*l9_455)*l9_458.w);
}
l9_403.normal=l9_455;
float3 l9_479=l9_403.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_480=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_480=float4(1.0,fract(in.boneData.yzw));
l9_480.x-=dot(l9_480.yzw,float3(1.0));
}
float4 l9_481=l9_480;
float4 l9_482=l9_481;
int l9_483=int(in.boneData.x);
int l9_484=int(in.boneData.y);
int l9_485=int(in.boneData.z);
int l9_486=int(in.boneData.w);
int l9_487=l9_483;
float3x3 l9_488=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_487].normalMatrix[2].xyz));
float3x3 l9_489=l9_488;
float3x3 l9_490=l9_489;
int l9_491=l9_484;
float3x3 l9_492=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_491].normalMatrix[2].xyz));
float3x3 l9_493=l9_492;
float3x3 l9_494=l9_493;
int l9_495=l9_485;
float3x3 l9_496=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_495].normalMatrix[2].xyz));
float3x3 l9_497=l9_496;
float3x3 l9_498=l9_497;
int l9_499=l9_486;
float3x3 l9_500=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_499].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_499].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_499].normalMatrix[2].xyz));
float3x3 l9_501=l9_500;
float3x3 l9_502=l9_501;
l9_479=((((l9_490*l9_479)*l9_482.x)+((l9_494*l9_479)*l9_482.y))+((l9_498*l9_479)*l9_482.z))+((l9_502*l9_479)*l9_482.w);
}
l9_403.tangent=l9_479;
l9_353=l9_403;
float3 l9_503=(*sc_set0.UserUniforms).voxelization_params_camera_pos;
float2 l9_504=((l9_353.position.xy/float2(l9_353.position.w))*0.5)+float2(0.5);
out.varTex01=float4(l9_504.x,l9_504.y,out.varTex01.z,out.varTex01.w);
l9_353.position=(*sc_set0.UserUniforms).sc_ModelMatrixVoxelization*l9_353.position;
float3 l9_505=l9_353.position.xyz-l9_503;
l9_353.position=float4(l9_505.x,l9_505.y,l9_505.z,l9_353.position.w);
out.varPosAndMotion=float4(l9_353.position.xyz.x,l9_353.position.xyz.y,l9_353.position.xyz.z,out.varPosAndMotion.w);
float3 l9_506=normalize(l9_353.normal);
out.varNormalAndMotion=float4(l9_506.x,l9_506.y,l9_506.z,out.varNormalAndMotion.w);
float l9_507=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_508=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_509=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_510=(*sc_set0.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_511=(*sc_set0.UserUniforms).voxelization_params_frustum_nf.x;
float l9_512=(*sc_set0.UserUniforms).voxelization_params_frustum_nf.y;
float l9_513=l9_507;
float l9_514=l9_508;
float l9_515=l9_509;
float l9_516=l9_510;
float l9_517=l9_511;
float l9_518=l9_512;
float4x4 l9_519=float4x4(float4(2.0/(l9_514-l9_513),0.0,0.0,(-(l9_514+l9_513))/(l9_514-l9_513)),float4(0.0,2.0/(l9_516-l9_515),0.0,(-(l9_516+l9_515))/(l9_516-l9_515)),float4(0.0,0.0,(-2.0)/(l9_518-l9_517),(-(l9_518+l9_517))/(l9_518-l9_517)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_520=l9_519;
float4 l9_521=float4(0.0);
float3 l9_522=(l9_520*l9_353.position).xyz;
l9_521=float4(l9_522.x,l9_522.y,l9_522.z,l9_521.w);
l9_521.w=1.0;
out.varScreenPos=l9_521;
float4 l9_523=l9_521*1.0;
float4 l9_524=l9_523;
sc_SetClipPosition(l9_524,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_2=l9_353;
}
}
v=param_2;
float3 param_7=out.varPosAndMotion.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float4 l9_525=((*sc_set0.UserUniforms).sc_PrevFrameModelMatrix*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse)*float4(param_7,1.0);
float3 l9_526=param_7;
float3 l9_527=l9_525.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
int l9_528=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_528=0;
}
else
{
l9_528=gl_InstanceIndex%2;
}
int l9_529=l9_528;
float4 l9_530=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_529]*float4(l9_526,1.0);
float2 l9_531=l9_530.xy/float2(l9_530.w);
l9_530=float4(l9_531.x,l9_531.y,l9_530.z,l9_530.w);
int l9_532=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_532=0;
}
else
{
l9_532=gl_InstanceIndex%2;
}
int l9_533=l9_532;
float4 l9_534=(*sc_set1.sc_CameraUBO).sc_PrevFrameViewProjectionMatrixArray[l9_533]*float4(l9_527,1.0);
float2 l9_535=l9_534.xy/float2(l9_534.w);
l9_534=float4(l9_535.x,l9_535.y,l9_534.z,l9_534.w);
float2 l9_536=(l9_530.xy-l9_534.xy)*0.5;
out.varPosAndMotion.w=l9_536.x;
out.varNormalAndMotion.w=l9_536.y;
}
}
if (PreviewInfo.Saved)
{
out.PreviewVertexColor=float4(PreviewInfo.Color.xyz,1.0);
out.PreviewVertexSaved=1.0;
}
return out;
}
} // VERTEX SHADER


namespace SNAP_FS {
struct ShadowMapParameters
{
float4 lightSpacePos;
float shadowDensity;
float3 lightDirection;
float bias0;
float radius;
float3 L;
float3 N;
float NdotL;
float2 spotOuterAngleAndCos;
float lightNear;
float lightFar;
};
struct sc_RayTracingHitPayload
{
float3 viewDirWS;
float3 positionWS;
float3 normalWS;
float4 tangentWS;
float4 color;
float2 uv0;
float2 uv1;
float2 uv2;
float2 uv3;
uint2 id;
};
struct SurfaceProperties
{
float3 albedo;
float opacity;
float3 normal;
float3 positionWS;
float3 viewDirWS;
float metallic;
float roughness;
float3 emissive;
float3 ao;
float3 specularAo;
float3 bakedShadows;
float3 specColor;
};
struct LightingComponents
{
float3 directDiffuse;
float3 directSpecular;
float3 indirectDiffuse;
float3 indirectSpecular;
float3 emitted;
float3 transmitted;
};
struct LightProperties
{
float3 direction;
float3 color;
float attenuation;
};
struct sc_SphericalGaussianLight_t
{
float3 color;
float sharpness;
float3 axis;
};
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float3 BumpedNormal;
float3 ViewDirWS;
float3 PositionWS;
float3 VertexNormal_WorldSpace;
float2 Surface_UVCoord0;
};
struct sc_Camera_t
{
float3 position;
float aspect;
float2 clipPlanes;
};
struct sc_CameraUBO_obj
{
float4 sc_Time;
float4 sc_UniformConstants;
float4x4 sc_ViewProjectionMatrixArray[4];
float4x4 sc_ViewProjectionMatrixInverseArray[4];
float4x4 sc_ProjectionMatrixArray[4];
float4x4 sc_ProjectionMatrixInverseArray[4];
float4x4 sc_ViewMatrixArray[4];
float4x4 sc_ViewMatrixInverseArray[4];
float4x4 sc_PrevFrameViewProjectionMatrixArray[4];
float4 sc_CurrentRenderTargetDims;
float4 sc_WindowToViewportTransform;
float4 sc_StereoClipPlanes[2];
sc_Camera_t sc_Camera;
};
struct sc_DrawCallUBO_obj
{
float4x4 sc_ModelMatrix;
float4x4 sc_ModelMatrixInverse;
float3x3 sc_NormalMatrix;
float sc_ShadowDensity;
float4 sc_ShadowColor;
float4x4 sc_ProjectorMatrix;
float4 weights0;
float4 weights1;
int sc_ViewMask;
};
struct ShadowMapParams_t
{
float4x4 params;
float4x4 lightSpaceMatrix;
float4x4 invLightSpaceMatrix;
};
struct userUniformsObj
{
ShadowMapParams_t sc_ShadowMapParams[1];
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
float4 sc_ShadowMapTextureSize;
float4 voxelization_params_0;
float4 voxelization_params_frustum_lrbt;
float4 voxelization_params_frustum_nf;
float3 voxelization_params_camera_pos;
float4x4 sc_ModelMatrixVoxelization;
float correctedIntensity;
float3x3 intensityTextureTransform;
float4 intensityTextureUvMinMax;
float4 intensityTextureBorderColor;
int PreviewEnabled;
float alphaTestThreshold;
float3x3 backCapTexTransform;
float4 backCapTexUvMinMax;
float4 backCapTexBorderColor;
float2 backCapTexScale;
float2 backCapTexOffset;
float4 backCapStartingColor;
float4 backCapEndingColor;
float backCapGradientRamp;
float backCapMetallic;
float backCapRoughness;
float3x3 frontCapTexTransform;
float4 frontCapTexUvMinMax;
float4 frontCapTexBorderColor;
float2 frontCapTexScale;
float2 frontCapTexOffset;
float4 frontCapStartingColor;
float4 frontCapEndingColor;
float frontCapGradientRamp;
float frontCapMetallic;
float frontCapRoughness;
float3x3 outerEdgeTexTransform;
float4 outerEdgeTexUvMinMax;
float4 outerEdgeTexBorderColor;
float2 outerEdgeTexScale;
float2 outerEdgeTexOffset;
float4 outerEdgeStartingColor;
float4 outerEdgeEndingColor;
float outerEdgeGradientRamp;
float outerEdgeMetallic;
float outerRoughness;
float3x3 InnerEdgeTexTransform;
float4 InnerEdgeTexUvMinMax;
float4 InnerEdgeTexBorderColor;
float2 InnerEdgeTexScale;
float2 InnerEdgeTexOffset;
float4 InnerEdgeStartingColor;
float4 InnerEdgeEndingColor;
float InnerEdgeGradientRamp;
float InnerEdgeMetallic;
float InnerEdgeRoughness;
float Port_Input0_N143;
float Port_Input1_N143;
float Port_RangeMinA_N132;
float Port_RangeMaxA_N132;
float Port_RangeMinB_N132;
float Port_RangeMaxB_N132;
float2 Port_Import_N133;
float2 Port_Center_N134;
float2 Port_Import_N135;
float Port_RangeMinA_N164;
float Port_RangeMaxA_N164;
float Port_RangeMinB_N164;
float Port_RangeMaxB_N164;
float Port_Input1_N142;
float Port_Input2_N142;
float4 Port_Default_N146;
float Port_Opacity_N149;
float3 Port_Normal_N149;
float3 Port_Emissive_N149;
float3 Port_AO_N149;
float3 Port_SpecularAO_N149;
float Port_Input0_N112;
float Port_Input1_N112;
float Port_RangeMinA_N101;
float Port_RangeMaxA_N101;
float Port_RangeMinB_N101;
float Port_RangeMaxB_N101;
float2 Port_Import_N102;
float2 Port_Center_N103;
float2 Port_Import_N104;
float Port_RangeMinA_N160;
float Port_RangeMaxA_N160;
float Port_RangeMinB_N160;
float Port_RangeMaxB_N160;
float Port_Input1_N111;
float Port_Input2_N111;
float4 Port_Default_N010;
float Port_Opacity_N118;
float3 Port_Normal_N118;
float3 Port_Emissive_N118;
float3 Port_AO_N118;
float3 Port_SpecularAO_N118;
float Port_Input1_N054;
float Port_Input0_N066;
float Port_Input1_N066;
float Port_RangeMinA_N033;
float Port_RangeMaxA_N033;
float Port_RangeMinB_N033;
float Port_RangeMaxB_N033;
float2 Port_Import_N017;
float2 Port_Center_N047;
float2 Port_Import_N058;
float Port_RangeMinA_N153;
float Port_RangeMaxA_N153;
float Port_RangeMinB_N153;
float Port_RangeMaxB_N153;
float Port_Input1_N065;
float Port_Input2_N065;
float4 Port_Default_N046;
float Port_Opacity_N057;
float3 Port_Normal_N057;
float3 Port_Emissive_N057;
float3 Port_AO_N057;
float3 Port_SpecularAO_N057;
float Port_Input0_N035;
float Port_Input1_N035;
float Port_RangeMinA_N023;
float Port_RangeMaxA_N023;
float Port_RangeMinB_N023;
float Port_RangeMaxB_N023;
float2 Port_Import_N024;
float2 Port_Center_N025;
float2 Port_Import_N026;
float Port_RangeMinA_N155;
float Port_RangeMaxA_N155;
float Port_RangeMinB_N155;
float Port_RangeMaxB_N155;
float Port_Input1_N034;
float Port_Input2_N034;
float4 Port_Default_N077;
float Port_Opacity_N080;
float3 Port_Normal_N080;
float3 Port_Emissive_N080;
float3 Port_AO_N080;
float3 Port_SpecularAO_N080;
float Port_Input1_N043;
float Port_Input1_N014;
float depthRef;
};
struct sc_DirectionalLight_t
{
float3 direction;
float4 color;
int shadowMapParamsIndex;
};
struct sc_PointLight_t
{
float falloffRangeSqr;
float falloffRangeNegInvSqrSqr;
float angleScale;
float angleOffset;
float3 direction;
float3 position;
float4 color;
int shadowMapParamsIndex;
};
struct sc_AmbientLight_t
{
float3 color;
float intensity;
};
struct sc_LightEstimationData_t
{
sc_SphericalGaussianLight_t sg[12];
float3 ambientLight;
};
struct sc_LightingUBO_obj
{
sc_PointLight_t sc_PointLights[5];
sc_DirectionalLight_t sc_DirectionalLights[3];
sc_AmbientLight_t sc_AmbientLights[3];
sc_LightEstimationData_t sc_LightEstimationData;
float3 sc_EnvmapRotation;
float2 sc_EnvmapRotationSinCos;
float sc_EnvmapExposure;
float3 sc_Sh[9];
float sc_ShIntensity;
float4 sc_EnvmapDiffuseSize;
float4 sc_EnvmapDiffuseDims;
float4 sc_EnvmapDiffuseView;
float4 sc_EnvmapSpecularSize;
float4 sc_EnvmapSpecularDims;
float4 sc_EnvmapSpecularView;
float4 sc_SpecularCubemapSize;
};
struct sc_RayTracingCasterVertexBuffer_obj
{
float sc_RayTracingCasterVertices[1];
};
struct sc_RayTracingCasterNonAnimatedVertexBuffer_obj
{
float sc_RayTracingCasterNonAnimatedVertices[1];
};
struct sc_RTCasterUBO_obj
{
uint4 sc_RayTracingCasterConfiguration;
uint4 sc_RayTracingCasterOffsetPNTC;
uint4 sc_RayTracingCasterOffsetTexture;
uint4 sc_RayTracingCasterFormatPNTC;
uint4 sc_RayTracingCasterFormatTexture;
};
struct sc_RayTracingCasterIndexBuffer_obj
{
uint sc_RayTracingCasterTriangles[1];
};
struct sc_RTReceiverUBO_obj
{
int sc_RayTracingReceiverEffectsMask;
float3 sc_RayTracingOriginScale;
uint sc_RayTracingReceiverMask;
float3 sc_RayTracingOriginOffset;
uint sc_RayTracingReceiverId;
};
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_Bone_t
{
float4 boneMatrix[3];
float4 normalMatrix[3];
};
struct sc_BonesUBO_obj
{
sc_Bone_t sc_Bones[1];
};
struct sc_Set0
{
const device sc_RayTracingCasterIndexBuffer_obj* sc_RayTracingCasterIndexBuffer [[id(0)]];
const device sc_RayTracingCasterVertexBuffer_obj* sc_RayTracingCasterVertexBuffer [[id(1)]];
const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj* sc_RayTracingCasterNonAnimatedVertexBuffer [[id(2)]];
constant userUniformsObj* UserUniforms [[id(3)]];
texture2d<float> InnerEdgeTex [[id(4)]];
texture2d<float> backCapTex [[id(5)]];
texture2d<float> frontCapTex [[id(6)]];
texture2d<float> intensityTexture [[id(7)]];
texture2d<float> outerEdgeTex [[id(8)]];
texture2d<float> sc_EnvmapDiffuse [[id(9)]];
texture2d<float> sc_EnvmapSpecular [[id(10)]];
texture2d<float> sc_RayTracingGlobalIllumination [[id(19)]];
texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric [[id(20)]];
texture2d<float> sc_RayTracingRayDirection [[id(21)]];
texture2d<float> sc_RayTracingReflections [[id(22)]];
texture2d<float> sc_RayTracingShadows [[id(23)]];
texture2d<float> sc_SSAOTexture [[id(24)]];
texture2d<float> sc_ScreenTexture [[id(25)]];
depth2d<float> sc_ShadowMapTexture [[id(27)]];
texture2d<float> sc_ShadowTexture [[id(28)]];
texturecube<float> sc_SpecularCubemap [[id(29)]];
sampler InnerEdgeTexSmpSC [[id(31)]];
sampler backCapTexSmpSC [[id(32)]];
sampler frontCapTexSmpSC [[id(33)]];
sampler intensityTextureSmpSC [[id(34)]];
sampler outerEdgeTexSmpSC [[id(35)]];
sampler sc_EnvmapDiffuseSmpSC [[id(36)]];
sampler sc_EnvmapSpecularSmpSC [[id(37)]];
sampler sc_RayTracingGlobalIlluminationSmpSC [[id(39)]];
sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC [[id(40)]];
sampler sc_RayTracingRayDirectionSmpSC [[id(41)]];
sampler sc_RayTracingReflectionsSmpSC [[id(42)]];
sampler sc_RayTracingShadowsSmpSC [[id(43)]];
sampler sc_SSAOTextureSmpSC [[id(44)]];
sampler sc_ScreenTextureSmpSC [[id(45)]];
sampler sc_ShadowMapTextureSmpSC [[id(47)]];
sampler sc_ShadowTextureSmpSC [[id(48)]];
sampler sc_SpecularCubemapSmpSC [[id(49)]];
};
struct sc_Set1
{
constant sc_LightingUBO_obj* sc_LightingUBO [[id(0)]];
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_RTReceiverUBO_obj* sc_RTReceiverUBO [[id(4)]];
constant sc_RTCasterUBO_obj* sc_RTCasterUBO [[id(5)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_frag_out
{
float4 sc_FragData0 [[color(0)]];
};
struct main_frag_in
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
float2 varShadowTex [[user(locn7)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
};
// Implementation of the GLSL mod() function,which is slightly different than Metal fmod()
template<typename Tx,typename Ty>
Tx mod(Tx x,Ty y)
{
return x-y*floor(x/y);
}
sc_RayTracingHitPayload sc_RayTracingEvaluateHitPayload(thread const int2& screenPos,constant sc_DrawCallUBO_obj& sc_DrawCallUBO,const device sc_RayTracingCasterVertexBuffer_obj& sc_RayTracingCasterVertexBuffer,const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj& sc_RayTracingCasterNonAnimatedVertexBuffer,constant sc_RTCasterUBO_obj& sc_RTCasterUBO,const device sc_RayTracingCasterIndexBuffer_obj& sc_RayTracingCasterIndexBuffer,thread texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric,thread sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC,thread texture2d<float> sc_RayTracingRayDirection,thread sampler sc_RayTracingRayDirectionSmpSC)
{
uint4 idAndBarycentric=sc_RayTracingHitCasterIdAndBarycentric.read(uint2(screenPos),0);
sc_RayTracingHitPayload rhp;
rhp.id=idAndBarycentric.xy;
if (rhp.id.x!=(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y&65535u))
{
return rhp;
}
float2 brcVW=float2(as_type<half2>(idAndBarycentric.z|(idAndBarycentric.w<<uint(16))));
float3 brc=float3((1.0-brcVW.x)-brcVW.y,brcVW);
float2 param=sc_RayTracingRayDirection.read(uint2(screenPos),0).xy;
float3 l9_0=float3(param.x,param.y,(1.0-abs(param.x))-abs(param.y));
float l9_1=fast::clamp(-l9_0.z,0.0,1.0);
float l9_2;
if (l9_0.x>=0.0)
{
l9_2=-l9_1;
}
else
{
l9_2=l9_1;
}
float l9_3=l9_2;
float l9_4;
if (l9_0.y>=0.0)
{
l9_4=-l9_1;
}
else
{
l9_4=l9_1;
}
float2 l9_5=l9_0.xy+float2(l9_3,l9_4);
l9_0=float3(l9_5.x,l9_5.y,l9_0.z);
float3 l9_6=normalize(l9_0);
float3 rayDir=l9_6;
rhp.viewDirWS=-rayDir;
uint param_1=rhp.id.y;
uint l9_7=min(param_1,sc_RTCasterUBO.sc_RayTracingCasterConfiguration.z);
uint l9_8=l9_7*6u;
uint l9_9=l9_8&4294967292u;
uint4 l9_10=(uint4(uint2(sc_RayTracingCasterIndexBuffer.sc_RayTracingCasterTriangles[l9_9/4u]),uint2(sc_RayTracingCasterIndexBuffer.sc_RayTracingCasterTriangles[(l9_9/4u)+1u]))&uint4(65535u,4294967295u,65535u,4294967295u))>>uint4(0u,16u,0u,16u);
uint3 l9_11;
if (l9_8==l9_9)
{
l9_11=l9_10.xyz;
}
else
{
l9_11=l9_10.yzw;
}
uint3 l9_12=l9_11;
uint3 i=l9_12;
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u)
{
float3 param_2=brc;
uint3 param_3=i;
uint param_4=0u;
uint3 l9_13=uint3((param_3*uint3(6u))+uint3(param_4));
uint l9_14=l9_13.x;
float3 l9_15=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_14+2u]);
uint l9_16=l9_13.y;
float3 l9_17=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_16+2u]);
uint l9_18=l9_13.z;
float3 l9_19=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_18+2u]);
float3 l9_20=((l9_15*param_2.x)+(l9_17*param_2.y))+(l9_19*param_2.z);
rhp.positionWS=l9_20;
}
else
{
float3 param_5=brc;
uint3 param_6=i;
uint3 l9_21=uint3((param_6.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x,(param_6.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x,(param_6.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.x);
float3 l9_22=float3(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.x==5u)
{
uint l9_23=l9_21.x;
float3 l9_24=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_23+2u]);
uint l9_25=l9_21.y;
float3 l9_26=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_25+2u]);
uint l9_27=l9_21.z;
float3 l9_28=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_27+2u]);
l9_22=((l9_24*param_5.x)+(l9_26*param_5.y))+(l9_28*param_5.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.x==6u)
{
uint l9_29=l9_21.x;
float3 l9_30=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_29]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_29+1u]))).x);
uint l9_31=l9_21.y;
float3 l9_32=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_31]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_31+1u]))).x);
uint l9_33=l9_21.z;
float3 l9_34=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_33]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_33+1u]))).x);
l9_22=((l9_30*param_5.x)+(l9_32*param_5.y))+(l9_34*param_5.z);
}
else
{
l9_22=float3(1.0,0.0,0.0);
}
}
float3 l9_35=l9_22;
float3 positionOS=l9_35;
rhp.positionWS=(sc_DrawCallUBO.sc_ModelMatrix*float4(positionOS,1.0)).xyz;
}
if (sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y>0u)
{
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u)
{
float3 param_7=brc;
uint3 param_8=i;
uint param_9=3u;
uint3 l9_36=uint3((param_8*uint3(6u))+uint3(param_9));
uint l9_37=l9_36.x;
float3 l9_38=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_37+2u]);
uint l9_39=l9_36.y;
float3 l9_40=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_39+2u]);
uint l9_41=l9_36.z;
float3 l9_42=float3(sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41+1u],sc_RayTracingCasterNonAnimatedVertexBuffer.sc_RayTracingCasterNonAnimatedVertices[l9_41+2u]);
float3 l9_43=((l9_38*param_7.x)+(l9_40*param_7.y))+(l9_42*param_7.z);
rhp.normalWS=l9_43;
}
else
{
float3 param_10=brc;
uint3 param_11=i;
uint3 l9_44=uint3((param_11.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y,(param_11.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y,(param_11.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.y);
float3 l9_45=float3(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.y==5u)
{
uint l9_46=l9_44.x;
float3 l9_47=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_46+2u]);
uint l9_48=l9_44.y;
float3 l9_49=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_48+2u]);
uint l9_50=l9_44.z;
float3 l9_51=float3(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_50+2u]);
l9_45=((l9_47*param_10.x)+(l9_49*param_10.y))+(l9_51*param_10.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.y==6u)
{
uint l9_52=l9_44.x;
float3 l9_53=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_52]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_52+1u]))).x);
uint l9_54=l9_44.y;
float3 l9_55=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_54]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_54+1u]))).x);
uint l9_56=l9_44.z;
float3 l9_57=float3(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_56]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_56+1u]))).x);
l9_45=((l9_53*param_10.x)+(l9_55*param_10.y))+(l9_57*param_10.z);
}
else
{
l9_45=float3(1.0,0.0,0.0);
}
}
float3 l9_58=l9_45;
float3 normalOS=l9_58;
rhp.normalWS=normalize(sc_DrawCallUBO.sc_NormalMatrix*normalOS);
}
}
else
{
rhp.normalWS=float3(1.0,0.0,0.0);
}
bool l9_59=!(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x==2u);
bool l9_60;
if (l9_59)
{
l9_60=sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z>0u;
}
else
{
l9_60=l9_59;
}
if (l9_60)
{
float3 param_12=brc;
uint3 param_13=i;
uint3 l9_61=uint3((param_13.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z,(param_13.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z,(param_13.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.z);
float4 l9_62=float4(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==5u)
{
uint l9_63=l9_61.x;
float4 l9_64=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_63+3u]);
uint l9_65=l9_61.y;
float4 l9_66=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_65+3u]);
uint l9_67=l9_61.z;
float4 l9_68=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_67+3u]);
l9_62=((l9_64*param_12.x)+(l9_66*param_12.y))+(l9_68*param_12.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==6u)
{
uint l9_69=l9_61.x;
float4 l9_70=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_69]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_69+1u]))));
uint l9_71=l9_61.y;
float4 l9_72=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_71]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_71+1u]))));
uint l9_73=l9_61.z;
float4 l9_74=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_73]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_73+1u]))));
l9_62=((l9_70*param_12.x)+(l9_72*param_12.y))+(l9_74*param_12.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.z==2u)
{
uint l9_75=l9_61.x;
uint l9_76=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_75]);
uint l9_77=l9_76&255u;
uint l9_78=(l9_76>>uint(8))&255u;
uint l9_79=(l9_76>>uint(16))&255u;
uint l9_80=(l9_76>>uint(24))&255u;
float4 l9_81=float4(float(l9_77),float(l9_78),float(l9_79),float(l9_80))/float4(255.0);
uint l9_82=l9_61.y;
uint l9_83=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_82]);
uint l9_84=l9_83&255u;
uint l9_85=(l9_83>>uint(8))&255u;
uint l9_86=(l9_83>>uint(16))&255u;
uint l9_87=(l9_83>>uint(24))&255u;
float4 l9_88=float4(float(l9_84),float(l9_85),float(l9_86),float(l9_87))/float4(255.0);
uint l9_89=l9_61.z;
uint l9_90=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_89]);
uint l9_91=l9_90&255u;
uint l9_92=(l9_90>>uint(8))&255u;
uint l9_93=(l9_90>>uint(16))&255u;
uint l9_94=(l9_90>>uint(24))&255u;
float4 l9_95=float4(float(l9_91),float(l9_92),float(l9_93),float(l9_94))/float4(255.0);
l9_62=((l9_81*param_12.x)+(l9_88*param_12.y))+(l9_95*param_12.z);
}
else
{
l9_62=float4(1.0,0.0,0.0,0.0);
}
}
}
float4 l9_96=l9_62;
float4 tangentOS=l9_96;
float3 tangentWS=normalize(sc_DrawCallUBO.sc_NormalMatrix*tangentOS.xyz);
rhp.tangentWS=float4(tangentWS,tangentOS.w);
}
else
{
rhp.tangentWS=float4(1.0,0.0,0.0,1.0);
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w>0u)
{
float3 param_14=brc;
uint3 param_15=i;
uint3 l9_97=uint3((param_15.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w,(param_15.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w,(param_15.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetPNTC.w);
float4 l9_98=float4(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==5u)
{
uint l9_99=l9_97.x;
float4 l9_100=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_99+3u]);
uint l9_101=l9_97.y;
float4 l9_102=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_101+3u]);
uint l9_103=l9_97.z;
float4 l9_104=float4(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+1u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+2u],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_103+3u]);
l9_98=((l9_100*param_14.x)+(l9_102*param_14.y))+(l9_104*param_14.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==6u)
{
uint l9_105=l9_97.x;
float4 l9_106=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_105]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_105+1u]))));
uint l9_107=l9_97.y;
float4 l9_108=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_107]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_107+1u]))));
uint l9_109=l9_97.z;
float4 l9_110=float4(float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_109]))),float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_109+1u]))));
l9_98=((l9_106*param_14.x)+(l9_108*param_14.y))+(l9_110*param_14.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatPNTC.w==2u)
{
uint l9_111=l9_97.x;
uint l9_112=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_111]);
uint l9_113=l9_112&255u;
uint l9_114=(l9_112>>uint(8))&255u;
uint l9_115=(l9_112>>uint(16))&255u;
uint l9_116=(l9_112>>uint(24))&255u;
float4 l9_117=float4(float(l9_113),float(l9_114),float(l9_115),float(l9_116))/float4(255.0);
uint l9_118=l9_97.y;
uint l9_119=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_118]);
uint l9_120=l9_119&255u;
uint l9_121=(l9_119>>uint(8))&255u;
uint l9_122=(l9_119>>uint(16))&255u;
uint l9_123=(l9_119>>uint(24))&255u;
float4 l9_124=float4(float(l9_120),float(l9_121),float(l9_122),float(l9_123))/float4(255.0);
uint l9_125=l9_97.z;
uint l9_126=as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_125]);
uint l9_127=l9_126&255u;
uint l9_128=(l9_126>>uint(8))&255u;
uint l9_129=(l9_126>>uint(16))&255u;
uint l9_130=(l9_126>>uint(24))&255u;
float4 l9_131=float4(float(l9_127),float(l9_128),float(l9_129),float(l9_130))/float4(255.0);
l9_98=((l9_117*param_14.x)+(l9_124*param_14.y))+(l9_131*param_14.z);
}
else
{
l9_98=float4(1.0,0.0,0.0,0.0);
}
}
}
float4 l9_132=l9_98;
rhp.color=l9_132;
}
float2 dummyRedBlack=float2(dot(brc,float3(uint3(1u)-(i%uint3(2u)))),0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x>0u)
{
float3 param_16=brc;
uint3 param_17=i;
uint3 l9_133=uint3((param_17.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x,(param_17.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x,(param_17.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.x);
float2 l9_134=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x==5u)
{
uint l9_135=l9_133.x;
float2 l9_136=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_135],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_135+1u]);
uint l9_137=l9_133.y;
float2 l9_138=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_137],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_137+1u]);
uint l9_139=l9_133.z;
float2 l9_140=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_139],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_139+1u]);
l9_134=((l9_136*param_16.x)+(l9_138*param_16.y))+(l9_140*param_16.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.x==6u)
{
uint l9_141=l9_133.x;
float2 l9_142=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_141])));
uint l9_143=l9_133.y;
float2 l9_144=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_143])));
uint l9_145=l9_133.z;
float2 l9_146=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_145])));
l9_134=((l9_142*param_16.x)+(l9_144*param_16.y))+(l9_146*param_16.z);
}
else
{
l9_134=float2(1.0,0.0);
}
}
float2 l9_147=l9_134;
rhp.uv0=l9_147;
}
else
{
rhp.uv0=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y>0u)
{
float3 param_18=brc;
uint3 param_19=i;
uint3 l9_148=uint3((param_19.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y,(param_19.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y,(param_19.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.y);
float2 l9_149=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y==5u)
{
uint l9_150=l9_148.x;
float2 l9_151=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_150],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_150+1u]);
uint l9_152=l9_148.y;
float2 l9_153=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_152],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_152+1u]);
uint l9_154=l9_148.z;
float2 l9_155=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_154],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_154+1u]);
l9_149=((l9_151*param_18.x)+(l9_153*param_18.y))+(l9_155*param_18.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.y==6u)
{
uint l9_156=l9_148.x;
float2 l9_157=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_156])));
uint l9_158=l9_148.y;
float2 l9_159=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_158])));
uint l9_160=l9_148.z;
float2 l9_161=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_160])));
l9_149=((l9_157*param_18.x)+(l9_159*param_18.y))+(l9_161*param_18.z);
}
else
{
l9_149=float2(1.0,0.0);
}
}
float2 l9_162=l9_149;
rhp.uv1=l9_162;
}
else
{
rhp.uv1=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z>0u)
{
float3 param_20=brc;
uint3 param_21=i;
uint3 l9_163=uint3((param_21.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z,(param_21.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z,(param_21.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.z);
float2 l9_164=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z==5u)
{
uint l9_165=l9_163.x;
float2 l9_166=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_165],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_165+1u]);
uint l9_167=l9_163.y;
float2 l9_168=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_167],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_167+1u]);
uint l9_169=l9_163.z;
float2 l9_170=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_169],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_169+1u]);
l9_164=((l9_166*param_20.x)+(l9_168*param_20.y))+(l9_170*param_20.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.z==6u)
{
uint l9_171=l9_163.x;
float2 l9_172=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_171])));
uint l9_173=l9_163.y;
float2 l9_174=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_173])));
uint l9_175=l9_163.z;
float2 l9_176=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_175])));
l9_164=((l9_172*param_20.x)+(l9_174*param_20.y))+(l9_176*param_20.z);
}
else
{
l9_164=float2(1.0,0.0);
}
}
float2 l9_177=l9_164;
rhp.uv2=l9_177;
}
else
{
rhp.uv2=dummyRedBlack;
}
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w>0u)
{
float3 param_22=brc;
uint3 param_23=i;
uint3 l9_178=uint3((param_23.x*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w,(param_23.y*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w,(param_23.z*(sc_RTCasterUBO.sc_RayTracingCasterConfiguration.y>>16u))+sc_RTCasterUBO.sc_RayTracingCasterOffsetTexture.w);
float2 l9_179=float2(0.0);
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w==5u)
{
uint l9_180=l9_178.x;
float2 l9_181=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_180],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_180+1u]);
uint l9_182=l9_178.y;
float2 l9_183=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_182],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_182+1u]);
uint l9_184=l9_178.z;
float2 l9_185=float2(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_184],sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_184+1u]);
l9_179=((l9_181*param_22.x)+(l9_183*param_22.y))+(l9_185*param_22.z);
}
else
{
if (sc_RTCasterUBO.sc_RayTracingCasterFormatTexture.w==6u)
{
uint l9_186=l9_178.x;
float2 l9_187=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_186])));
uint l9_188=l9_178.y;
float2 l9_189=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_188])));
uint l9_190=l9_178.z;
float2 l9_191=float2(as_type<half2>(as_type<uint>(sc_RayTracingCasterVertexBuffer.sc_RayTracingCasterVertices[l9_190])));
l9_179=((l9_187*param_22.x)+(l9_189*param_22.y))+(l9_191*param_22.z);
}
else
{
l9_179=float2(1.0,0.0);
}
}
float2 l9_192=l9_179;
rhp.uv3=l9_192;
}
else
{
rhp.uv3=dummyRedBlack;
}
return rhp;
}
float3 evaluateSSAO(thread const float3& positionWS,thread int& varStereoViewID,constant sc_CameraUBO_obj& sc_CameraUBO,thread texture2d<float> sc_SSAOTexture,thread sampler sc_SSAOTextureSmpSC)
{
if ((int(sc_SSAOEnabled_tmp)!=0))
{
int l9_0=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_0=0;
}
else
{
l9_0=varStereoViewID;
}
int l9_1=l9_0;
float4 clipSpaceCoord=sc_CameraUBO.sc_ViewProjectionMatrixArray[l9_1]*float4(positionWS,1.0);
float3 l9_2=clipSpaceCoord.xyz/float3(clipSpaceCoord.w);
clipSpaceCoord=float4(l9_2.x,l9_2.y,l9_2.z,clipSpaceCoord.w);
float4 shadowSample=sc_SSAOTexture.sample(sc_SSAOTextureSmpSC,((clipSpaceCoord.xy*0.5)+float2(0.5)));
return float3(shadowSample.x);
}
else
{
return float3(1.0);
}
}
float sampleHardwarePCF(thread const float2& coords,thread const float& currentDepth,thread const float& bias0,thread texture2d<float> sc_ShadowTexture,thread sampler sc_ShadowTextureSmpSC,thread depth2d<float> sc_ShadowMapTexture,thread sampler sc_ShadowMapTextureSmpSC)
{
if ((int(sc_ShadowMapHardwarePCF_tmp)!=0))
{
float3 l9_0=float3(coords,currentDepth-bias0);
return sc_ShadowMapTexture.sample_compare(sc_ShadowMapTextureSmpSC,l9_0.xy,l9_0.z);
}
else
{
float shadowDepth=sc_ShadowTexture.sample(sc_ShadowTextureSmpSC,coords).x;
return step(currentDepth-bias0,shadowDepth);
}
}
float evaluateShadowMap(thread const bool& isDirectional,thread const int& lightId,thread const float3& L,thread float4& gl_FragCoord,constant sc_CameraUBO_obj& sc_CameraUBO,thread texture2d<float> sc_ShadowTexture,thread sampler sc_ShadowTextureSmpSC,constant userUniformsObj& UserUniforms,thread depth2d<float> sc_ShadowMapTexture,thread sampler sc_ShadowMapTextureSmpSC,constant sc_LightingUBO_obj& sc_LightingUBO,thread float4& varPosAndMotion,thread float4& varNormalAndMotion)
{
float ret=1.0;
if ((int(sc_ShadowMapReceiver_tmp)!=0))
{
bool param=isDirectional;
int param_1=lightId;
float3 param_2=L;
ShadowMapParameters l9_0;
if (param)
{
sc_DirectionalLight_t l9_1;
l9_1.direction=sc_LightingUBO.sc_DirectionalLights[param_1].direction;
l9_1.color=sc_LightingUBO.sc_DirectionalLights[param_1].color;
l9_1.shadowMapParamsIndex=sc_LightingUBO.sc_DirectionalLights[param_1].shadowMapParamsIndex;
ShadowMapParams_t l9_2;
l9_2.params=UserUniforms.sc_ShadowMapParams[l9_1.shadowMapParamsIndex].params;
l9_2.lightSpaceMatrix=UserUniforms.sc_ShadowMapParams[l9_1.shadowMapParamsIndex].lightSpaceMatrix;
l9_2.invLightSpaceMatrix=UserUniforms.sc_ShadowMapParams[l9_1.shadowMapParamsIndex].invLightSpaceMatrix;
float4x4 l9_3=l9_2.params;
l9_0.lightSpacePos=l9_2.lightSpaceMatrix*float4(varPosAndMotion.xyz,1.0);
l9_0.shadowDensity=l9_3[1].w;
l9_0.spotOuterAngleAndCos=float2(0.0);
l9_0.lightDirection=l9_1.direction;
l9_0.bias0=l9_3[3].x;
l9_0.radius=l9_3[2].x;
l9_0.lightNear=l9_3[2].y;
l9_0.lightFar=l9_3[2].z;
l9_0.L=-l9_0.lightDirection;
}
else
{
sc_PointLight_t l9_4;
l9_4.falloffRangeSqr=sc_LightingUBO.sc_PointLights[param_1].falloffRangeSqr;
l9_4.falloffRangeNegInvSqrSqr=sc_LightingUBO.sc_PointLights[param_1].falloffRangeNegInvSqrSqr;
l9_4.angleScale=sc_LightingUBO.sc_PointLights[param_1].angleScale;
l9_4.angleOffset=sc_LightingUBO.sc_PointLights[param_1].angleOffset;
l9_4.direction=sc_LightingUBO.sc_PointLights[param_1].direction;
l9_4.position=sc_LightingUBO.sc_PointLights[param_1].position;
l9_4.color=sc_LightingUBO.sc_PointLights[param_1].color;
l9_4.shadowMapParamsIndex=sc_LightingUBO.sc_PointLights[param_1].shadowMapParamsIndex;
ShadowMapParams_t l9_5;
l9_5.params=UserUniforms.sc_ShadowMapParams[l9_4.shadowMapParamsIndex].params;
l9_5.lightSpaceMatrix=UserUniforms.sc_ShadowMapParams[l9_4.shadowMapParamsIndex].lightSpaceMatrix;
l9_5.invLightSpaceMatrix=UserUniforms.sc_ShadowMapParams[l9_4.shadowMapParamsIndex].invLightSpaceMatrix;
float4x4 l9_6=l9_5.params;
l9_0.lightSpacePos=l9_5.lightSpaceMatrix*float4(varPosAndMotion.xyz,1.0);
l9_0.shadowDensity=l9_6[1].w;
l9_0.spotOuterAngleAndCos=l9_6[3].xy;
l9_0.lightDirection=l9_6[2].xyz;
l9_0.bias0=l9_6[2].w;
l9_0.radius=l9_6[1].x;
l9_0.lightNear=l9_6[1].y;
l9_0.lightFar=l9_6[1].z;
l9_0.L=param_2;
}
l9_0.N=normalize(varNormalAndMotion.xyz);
l9_0.NdotL=dot(l9_0.N,l9_0.L);
ShadowMapParameters l9_7=l9_0;
ShadowMapParameters p=l9_7;
float w=p.lightSpacePos.w;
if (w<=0.0)
{
return 1.0;
}
float invW=1.0/w;
float2 uv=((p.lightSpacePos.xy*invW)*0.5)+float2(0.5);
float l9_8=p.spotOuterAngleAndCos.y;
bool l9_9=l9_8>0.0;
bool l9_10;
if (l9_9)
{
l9_10=dot(p.L,p.lightDirection)<p.spotOuterAngleAndCos.y;
}
else
{
l9_10=l9_9;
}
if (l9_10)
{
return 1.0;
}
float l9_11=uv.x;
bool l9_12=l9_11<0.0;
bool l9_13;
if (!l9_12)
{
l9_13=uv.x>1.0;
}
else
{
l9_13=l9_12;
}
bool l9_14;
if (!l9_13)
{
l9_14=uv.y<0.0;
}
else
{
l9_14=l9_13;
}
bool l9_15;
if (!l9_14)
{
l9_15=uv.y>1.0;
}
else
{
l9_15=l9_14;
}
if (l9_15)
{
return 1.0;
}
if (p.NdotL>0.0)
{
return 1.0;
}
float depth=((p.lightSpacePos.z*invW)*0.5)+0.5;
ShadowMapParameters param_3=p;
float l9_16=fast::clamp(-param_3.NdotL,0.0,1.0);
float l9_17=sqrt(fast::clamp(1.0-(l9_16*l9_16),0.0,1.0));
float l9_18=fast::min(2.0,l9_17/fast::max(l9_16,0.001));
float l9_19=fast::max(param_3.lightFar-param_3.lightNear,1e-06);
float l9_20=((1.0+l9_17)+(1.5*l9_18))/l9_19;
float bias0=p.bias0*l9_20;
float visibility=0.0;
if ((int(sc_ShadowMapIsSoftShadow_tmp)!=0))
{
float2 texUV=uv*UserUniforms.sc_ShadowMapTextureSize.xy;
float2 invRes=UserUniforms.sc_ShadowMapTextureSize.zw;
if ((int(sc_ShadowMapIsRandomSampling_tmp)!=0))
{
float filterRadius=fast::max((p.radius*UserUniforms.sc_ShadowMapTextureSize.x)/512.0,1.0);
float l9_21;
if ((int(sc_TAAEnabled_tmp)!=0))
{
l9_21=floor(sc_CameraUBO.sc_Time.x*60.0);
}
else
{
l9_21=0.0;
}
float temporalFrame=l9_21;
float2 param_4=gl_FragCoord.xy;
float param_5=temporalFrame;
uint2 l9_22=uint2(param_4);
uint l9_23=(l9_22.x+(l9_22.y*1931u))+(uint(param_5)*2903u);
l9_23 ^= (l9_23>>16u);
l9_23*=73244475u;
l9_23 ^= (l9_23>>16u);
l9_23*=73244475u;
l9_23 ^= (l9_23>>16u);
int l9_24=int(l9_23&255u);
float2 param_6=gl_FragCoord.xy+float2(0.5,0.25);
float param_7=temporalFrame+1.0;
uint2 l9_25=uint2(param_6);
uint l9_26=(l9_25.x+(l9_25.y*1931u))+(uint(param_7)*2903u);
l9_26 ^= (l9_26>>16u);
l9_26*=73244475u;
l9_26 ^= (l9_26>>16u);
l9_26*=73244475u;
l9_26 ^= (l9_26>>16u);
int l9_27=int(l9_26&255u);
float2 r2=fract(float2(0.5)+(float2(float(l9_24),float(l9_27))/float2(256.0)));
float sum=0.0;
int i=0;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (i<sc_ShadowMapSampleCount_tmp)
{
float2 ab=(r2*2.0)-float2(1.0);
float2 disk=ab-(ab*((ab.yx*0.2929)*ab.yx));
float2 param_8=(texUV+(disk*filterRadius))*invRes;
float param_9=depth;
float param_10=bias0;
sum+=sampleHardwarePCF(param_8,param_9,param_10,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC);
r2=fract(r2+float2(0.75487769,0.56984031));
i++;
continue;
}
else
{
break;
}
}
visibility=sum/float(sc_ShadowMapSampleCount_tmp);
}
else
{
float2 fc=texUV-float2(0.5);
float2 base_uv=(floor(fc)+float2(0.5))*invRes;
float2 st=fract(fc);
float s=st.x;
float t=st.y;
float uw0=4.0-(3.0*s);
float uw2=1.0+(3.0*s);
float u0=(((3.0-(2.0*s))/uw0)-2.0)*invRes.x;
float u1=((3.0+s)/7.0)*invRes.x;
float u2=((s/uw2)+2.0)*invRes.x;
float vw0=4.0-(3.0*t);
float vw2=1.0+(3.0*t);
float v0=(((3.0-(2.0*t))/vw0)-2.0)*invRes.y;
float v1=((3.0+t)/7.0)*invRes.y;
float v2=((t/vw2)+2.0)*invRes.y;
float2 param_11=base_uv+float2(u0,v0);
float param_12=depth;
float param_13=bias0;
float2 param_14=base_uv+float2(u1,v0);
float param_15=depth;
float param_16=bias0;
float2 param_17=base_uv+float2(u2,v0);
float param_18=depth;
float param_19=bias0;
float2 param_20=base_uv+float2(u0,v1);
float param_21=depth;
float param_22=bias0;
float2 param_23=base_uv+float2(u1,v1);
float param_24=depth;
float param_25=bias0;
float2 param_26=base_uv+float2(u2,v1);
float param_27=depth;
float param_28=bias0;
float2 param_29=base_uv+float2(u0,v2);
float param_30=depth;
float param_31=bias0;
float2 param_32=base_uv+float2(u1,v2);
float param_33=depth;
float param_34=bias0;
float2 param_35=base_uv+float2(u2,v2);
float param_36=depth;
float param_37=bias0;
float sum_1=(((((((((uw0*vw0)*sampleHardwarePCF(param_11,param_12,param_13,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC))+((7.0*vw0)*sampleHardwarePCF(param_14,param_15,param_16,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((uw2*vw0)*sampleHardwarePCF(param_17,param_18,param_19,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((uw0*7.0)*sampleHardwarePCF(param_20,param_21,param_22,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+(49.0*sampleHardwarePCF(param_23,param_24,param_25,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((uw2*7.0)*sampleHardwarePCF(param_26,param_27,param_28,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((uw0*vw2)*sampleHardwarePCF(param_29,param_30,param_31,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((7.0*vw2)*sampleHardwarePCF(param_32,param_33,param_34,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC)))+((uw2*vw2)*sampleHardwarePCF(param_35,param_36,param_37,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC));
visibility=sum_1*0.0069444445;
}
}
else
{
float2 param_38=uv;
float param_39=depth;
float param_40=bias0;
visibility=sampleHardwarePCF(param_38,param_39,param_40,sc_ShadowTexture,sc_ShadowTextureSmpSC,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC);
}
ret=(1.0-p.shadowDensity)+(p.shadowDensity*visibility);
}
return ret;
}
float evaluateDirectionalShadowMap(thread const int& lightId,thread float4& gl_FragCoord,constant sc_CameraUBO_obj& sc_CameraUBO,thread texture2d<float> sc_ShadowTexture,thread sampler sc_ShadowTextureSmpSC,constant userUniformsObj& UserUniforms,thread depth2d<float> sc_ShadowMapTexture,thread sampler sc_ShadowMapTextureSmpSC,constant sc_LightingUBO_obj& sc_LightingUBO,thread float4& varPosAndMotion,thread float4& varNormalAndMotion)
{
if ((int(sc_ShadowMapReceiver_tmp)!=0))
{
sc_DirectionalLight_t light;
light.direction=sc_LightingUBO.sc_DirectionalLights[lightId].direction;
light.color=sc_LightingUBO.sc_DirectionalLights[lightId].color;
light.shadowMapParamsIndex=sc_LightingUBO.sc_DirectionalLights[lightId].shadowMapParamsIndex;
if (light.shadowMapParamsIndex!=(-1))
{
bool param=true;
int param_1=lightId;
float3 param_2=float3(0.0);
return evaluateShadowMap(param,param_1,param_2,gl_FragCoord,sc_CameraUBO,sc_ShadowTexture,sc_ShadowTextureSmpSC,UserUniforms,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC,sc_LightingUBO,varPosAndMotion,varNormalAndMotion);
}
}
return 1.0;
}
float3 calculateDirectSpecular(thread const SurfaceProperties& surfaceProperties,thread const float3& L,thread const float3& V,constant sc_RTCasterUBO_obj& sc_RTCasterUBO)
{
float r=fast::max(surfaceProperties.roughness,0.029999999);
float3 F0=surfaceProperties.specColor;
float3 N=surfaceProperties.normal;
float3 H=normalize(L+V);
float param=dot(N,L);
float l9_0=fast::clamp(param,0.0,1.0);
float NdotL=l9_0;
float param_1=dot(N,V);
float l9_1=fast::clamp(param_1,0.0,1.0);
float NdotV=l9_1;
float param_2=dot(N,H);
float l9_2=fast::clamp(param_2,0.0,1.0);
float NdotH=l9_2;
float param_3=dot(V,H);
float l9_3=fast::clamp(param_3,0.0,1.0);
float VdotH=l9_3;
if (SC_DEVICE_CLASS_tmp>=2)
{
float param_4=NdotH;
float param_5=r;
float l9_4=param_5*param_5;
float l9_5=l9_4*l9_4;
float l9_6=param_4*param_4;
float l9_7=(l9_6*(l9_5-1.0))+1.0;
float l9_8=l9_7*l9_7;
float l9_9=9.9999999e-09;
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x!=0u)
{
l9_9=1e-07;
}
float l9_10=l9_5/(l9_8+l9_9);
float param_6=NdotL;
float param_7=NdotV;
float param_8=r;
float l9_11=param_6;
float l9_12=param_8;
float l9_13=l9_12+1.0;
l9_13=(l9_13*l9_13)*0.125;
float l9_14=(l9_11*(1.0-l9_13))+l9_13;
float l9_15=param_7;
float l9_16=param_8;
float l9_17=l9_16+1.0;
l9_17=(l9_17*l9_17)*0.125;
float l9_18=(l9_15*(1.0-l9_17))+l9_17;
float l9_19=1.0/(l9_14*l9_18);
float param_9=VdotH;
float3 param_10=F0;
float l9_20=param_9;
float3 l9_21=param_10;
float3 l9_22=float3(1.0);
float l9_23=1.0-l9_20;
float l9_24=l9_23*l9_23;
float l9_25=(l9_24*l9_24)*l9_23;
float3 l9_26=l9_21+((l9_22-l9_21)*l9_25);
float3 l9_27=l9_26;
return l9_27*(((l9_10*l9_19)*0.25)*NdotL);
}
else
{
float specPower=exp2(11.0-(10.0*r));
float param_11=VdotH;
float3 param_12=F0;
float l9_28=param_11;
float3 l9_29=param_12;
float3 l9_30=float3(1.0);
float l9_31=1.0-l9_28;
float l9_32=l9_31*l9_31;
float l9_33=(l9_32*l9_32)*l9_31;
float3 l9_34=l9_29+((l9_30-l9_29)*l9_33);
float3 l9_35=l9_34;
return ((l9_35*((specPower*0.125)+0.25))*pow(NdotH,specPower))*NdotL;
}
}
float evaluatePointShadowMap(thread const int& lightId,thread const float3& L,thread float4& gl_FragCoord,constant sc_CameraUBO_obj& sc_CameraUBO,thread texture2d<float> sc_ShadowTexture,thread sampler sc_ShadowTextureSmpSC,constant userUniformsObj& UserUniforms,thread depth2d<float> sc_ShadowMapTexture,thread sampler sc_ShadowMapTextureSmpSC,constant sc_LightingUBO_obj& sc_LightingUBO,thread float4& varPosAndMotion,thread float4& varNormalAndMotion)
{
if ((int(sc_ShadowMapReceiver_tmp)!=0))
{
sc_PointLight_t light;
light.falloffRangeSqr=sc_LightingUBO.sc_PointLights[lightId].falloffRangeSqr;
light.falloffRangeNegInvSqrSqr=sc_LightingUBO.sc_PointLights[lightId].falloffRangeNegInvSqrSqr;
light.angleScale=sc_LightingUBO.sc_PointLights[lightId].angleScale;
light.angleOffset=sc_LightingUBO.sc_PointLights[lightId].angleOffset;
light.direction=sc_LightingUBO.sc_PointLights[lightId].direction;
light.position=sc_LightingUBO.sc_PointLights[lightId].position;
light.color=sc_LightingUBO.sc_PointLights[lightId].color;
light.shadowMapParamsIndex=sc_LightingUBO.sc_PointLights[lightId].shadowMapParamsIndex;
if (light.shadowMapParamsIndex!=(-1))
{
bool param=false;
int param_1=lightId;
float3 param_2=L;
return evaluateShadowMap(param,param_1,param_2,gl_FragCoord,sc_CameraUBO,sc_ShadowTexture,sc_ShadowTextureSmpSC,UserUniforms,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC,sc_LightingUBO,varPosAndMotion,varNormalAndMotion);
}
}
return 1.0;
}
float2 calcSeamlessPanoramicUvsForSampling(thread const float2& uv,thread const float2& topMipRes,thread const float& lod)
{
if (SC_DEVICE_CLASS_tmp>=2)
{
float2 thisMipRes=fast::max(float2(1.0),topMipRes/float2(exp2(lod)));
return ((uv*(thisMipRes-float2(1.0)))/thisMipRes)+(float2(0.5)/thisMipRes);
}
else
{
return uv;
}
}
float3 getSpecularDominantDir(thread const float3& N,thread const float3& R,thread const float& roughness)
{
if (SC_DEVICE_CLASS_tmp>=2)
{
float lerpFactor=(roughness*roughness)*roughness;
return normalize(mix(R,N,float3(lerpFactor)));
}
else
{
return R;
}
}
float3 envBRDFApprox(thread const SurfaceProperties& surfaceProperties,thread const float& NdotV)
{
if (SC_DEVICE_CLASS_tmp>=2)
{
float param=surfaceProperties.roughness;
float param_1=NdotV;
float4 l9_0=(float4(-1.0,-0.0275,-0.57200003,0.022)*param)+float4(1.0,0.0425,1.04,-0.039999999);
float l9_1=(fast::min(l9_0.x*l9_0.x,exp2((-9.2799997)*param_1))*l9_0.x)+l9_0.y;
float2 l9_2=(float2(-1.04,1.04)*l9_1)+l9_0.zw;
float2 l9_3=l9_2;
float2 AB=l9_3;
return fast::max((surfaceProperties.specColor*AB.x)+float3(AB.y),float3(0.0));
}
else
{
float3 fresnelMax=fast::max(float3(1.0-surfaceProperties.roughness),surfaceProperties.specColor);
float param_2=NdotV;
float3 param_3=surfaceProperties.specColor;
float3 param_4=fresnelMax;
float l9_4=1.0-param_2;
float l9_5=l9_4*l9_4;
float l9_6=(l9_5*l9_5)*l9_4;
float3 l9_7=param_3+((param_4-param_3)*l9_6);
return l9_7;
}
}
float srgbToLinear(thread const float& x)
{
if (SC_DEVICE_CLASS_tmp>=2)
{
return pow(x,2.2);
}
else
{
return x*x;
}
}
float linearToSrgb(thread const float& x)
{
if (SC_DEVICE_CLASS_tmp>=2)
{
return pow(x,0.45454547);
}
else
{
return sqrt(x);
}
}
float4 ngsCalculateLighting(thread const float3& albedo,thread const float& opacity,thread const float3& normal,thread const float3& position,thread const float3& viewDir,thread const float3& emissive,thread const float& metallic,thread const float& roughness,thread const float3& ao,thread const float3& specularAO,thread int& varStereoViewID,thread texture2d<float> sc_EnvmapDiffuse,thread sampler sc_EnvmapDiffuseSmpSC,thread texture2d<float> sc_EnvmapSpecular,thread sampler sc_EnvmapSpecularSmpSC,thread texture2d<float> sc_ScreenTexture,thread sampler sc_ScreenTextureSmpSC,thread texture2d<float> sc_RayTracingReflections,thread sampler sc_RayTracingReflectionsSmpSC,thread texture2d<float> sc_RayTracingGlobalIllumination,thread sampler sc_RayTracingGlobalIlluminationSmpSC,thread texture2d<float> sc_RayTracingShadows,thread sampler sc_RayTracingShadowsSmpSC,thread float4& gl_FragCoord,constant sc_CameraUBO_obj& sc_CameraUBO,constant sc_DrawCallUBO_obj& sc_DrawCallUBO,thread float2& varShadowTex,thread texture2d<float> sc_ShadowTexture,thread sampler sc_ShadowTextureSmpSC,constant userUniformsObj& UserUniforms,thread depth2d<float> sc_ShadowMapTexture,thread sampler sc_ShadowMapTextureSmpSC,constant sc_LightingUBO_obj& sc_LightingUBO,thread float4& varPosAndMotion,thread float4& varNormalAndMotion,thread float4& sc_FragData0,thread texture2d<float> sc_SSAOTexture,thread sampler sc_SSAOTextureSmpSC,constant sc_RTCasterUBO_obj& sc_RTCasterUBO,constant sc_RTReceiverUBO_obj& sc_RTReceiverUBO,thread texturecube<float> sc_SpecularCubemap,thread sampler sc_SpecularCubemapSmpSC)
{
SurfaceProperties l9_0;
l9_0.albedo=float3(0.0);
l9_0.opacity=1.0;
l9_0.normal=float3(0.0);
l9_0.positionWS=float3(0.0);
l9_0.viewDirWS=float3(0.0);
l9_0.metallic=0.0;
l9_0.roughness=0.0;
l9_0.emissive=float3(0.0);
l9_0.ao=float3(1.0);
l9_0.specularAo=float3(1.0);
l9_0.bakedShadows=float3(1.0);
SurfaceProperties l9_1=l9_0;
SurfaceProperties surfaceProperties=l9_1;
surfaceProperties.opacity=opacity;
float3 param=albedo;
float3 l9_2;
if (SC_DEVICE_CLASS_tmp>=2)
{
l9_2=float3(pow(param.x,2.2),pow(param.y,2.2),pow(param.z,2.2));
}
else
{
l9_2=param*param;
}
float3 l9_3=l9_2;
surfaceProperties.albedo=l9_3;
surfaceProperties.normal=normalize(normal);
surfaceProperties.positionWS=position;
surfaceProperties.viewDirWS=viewDir;
float3 param_1=emissive;
float3 l9_4;
if (SC_DEVICE_CLASS_tmp>=2)
{
l9_4=float3(pow(param_1.x,2.2),pow(param_1.y,2.2),pow(param_1.z,2.2));
}
else
{
l9_4=param_1*param_1;
}
float3 l9_5=l9_4;
surfaceProperties.emissive=l9_5;
surfaceProperties.metallic=metallic;
surfaceProperties.roughness=roughness;
surfaceProperties.ao=ao;
surfaceProperties.specularAo=specularAO;
if ((int(sc_SSAOEnabled_tmp)!=0))
{
float3 param_2=surfaceProperties.positionWS;
surfaceProperties.ao=evaluateSSAO(param_2,varStereoViewID,sc_CameraUBO,sc_SSAOTexture,sc_SSAOTextureSmpSC);
}
SurfaceProperties param_3=surfaceProperties;
SurfaceProperties l9_6=param_3;
float3 l9_7=mix(float3(0.039999999),l9_6.albedo*l9_6.metallic,float3(l9_6.metallic));
float3 l9_8=mix(l9_6.albedo*(1.0-l9_6.metallic),float3(0.0),float3(l9_6.metallic));
param_3.albedo=l9_8;
param_3.specColor=l9_7;
SurfaceProperties l9_9=param_3;
surfaceProperties=l9_9;
SurfaceProperties param_4=surfaceProperties;
LightingComponents l9_10;
l9_10.directDiffuse=float3(0.0);
l9_10.directSpecular=float3(0.0);
l9_10.indirectDiffuse=float3(1.0);
l9_10.indirectSpecular=float3(0.0);
l9_10.emitted=float3(0.0);
l9_10.transmitted=float3(0.0);
LightingComponents l9_11=l9_10;
LightingComponents l9_12=l9_11;
float3 l9_13=param_4.viewDirWS;
int l9_14=0;
float4 l9_15=float4(param_4.bakedShadows,1.0);
if (sc_DirectionalLightsCount_tmp>0)
{
sc_DirectionalLight_t l9_16;
LightProperties l9_17;
int l9_18=0;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (l9_18<sc_DirectionalLightsCount_tmp)
{
l9_16.direction=sc_LightingUBO.sc_DirectionalLights[l9_18].direction;
l9_16.color=sc_LightingUBO.sc_DirectionalLights[l9_18].color;
l9_16.shadowMapParamsIndex=sc_LightingUBO.sc_DirectionalLights[l9_18].shadowMapParamsIndex;
l9_17.direction=l9_16.direction;
l9_17.color=l9_16.color.xyz;
l9_17.attenuation=l9_16.color.w;
l9_17.attenuation*=l9_15[(l9_14<3) ? l9_14 : 3];
if ((int(sc_ShadowMapReceiver_tmp)!=0))
{
if (UserUniforms.sc_ShadowMapParams[l9_16.shadowMapParamsIndex].params[1].w>0.0)
{
int l9_19=l9_18;
float l9_20=evaluateDirectionalShadowMap(l9_19,gl_FragCoord,sc_CameraUBO,sc_ShadowTexture,sc_ShadowTextureSmpSC,UserUniforms,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC,sc_LightingUBO,varPosAndMotion,varNormalAndMotion);
int l9_21=l9_16.shadowMapParamsIndex;
float3 l9_22=UserUniforms.sc_ShadowMapParams[l9_21].params[0].xyz;
float3 l9_23=l9_22;
l9_17.color=mix(l9_23,l9_17.color,float3(l9_20));
}
}
l9_14++;
LightingComponents l9_24=l9_12;
LightProperties l9_25=l9_17;
SurfaceProperties l9_26=param_4;
float3 l9_27=l9_13;
SurfaceProperties l9_28=l9_26;
float3 l9_29=l9_25.direction;
float l9_30=dot(l9_28.normal,l9_29);
float l9_31=fast::clamp(l9_30,0.0,1.0);
float3 l9_32=float3(l9_31);
l9_24.directDiffuse+=((l9_32*l9_25.color)*l9_25.attenuation);
SurfaceProperties l9_33=l9_26;
float3 l9_34=l9_25.direction;
float3 l9_35=l9_27;
l9_24.directSpecular+=((calculateDirectSpecular(l9_33,l9_34,l9_35,sc_RTCasterUBO)*l9_25.color)*l9_25.attenuation);
LightingComponents l9_36=l9_24;
l9_12=l9_36;
l9_18++;
continue;
}
else
{
break;
}
}
}
if (sc_PointLightsCount_tmp>0)
{
sc_PointLight_t l9_37;
LightProperties l9_38;
int l9_39=0;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (l9_39<sc_PointLightsCount_tmp)
{
l9_37.falloffRangeSqr=sc_LightingUBO.sc_PointLights[l9_39].falloffRangeSqr;
l9_37.falloffRangeNegInvSqrSqr=sc_LightingUBO.sc_PointLights[l9_39].falloffRangeNegInvSqrSqr;
l9_37.angleScale=sc_LightingUBO.sc_PointLights[l9_39].angleScale;
l9_37.angleOffset=sc_LightingUBO.sc_PointLights[l9_39].angleOffset;
l9_37.direction=sc_LightingUBO.sc_PointLights[l9_39].direction;
l9_37.position=sc_LightingUBO.sc_PointLights[l9_39].position;
l9_37.color=sc_LightingUBO.sc_PointLights[l9_39].color;
l9_37.shadowMapParamsIndex=sc_LightingUBO.sc_PointLights[l9_39].shadowMapParamsIndex;
float3 l9_40=l9_37.position-param_4.positionWS;
float l9_41=dot(l9_40,l9_40);
float l9_42=l9_37.falloffRangeSqr;
float l9_43=l9_41;
float l9_44=l9_42;
bool l9_45=l9_44>0.0;
bool l9_46=l9_45&&(l9_43>l9_42);
if (!l9_46)
{
float l9_47=rsqrt(l9_41);
l9_38.direction=l9_40*l9_47;
l9_38.color=l9_37.color.xyz;
l9_38.attenuation=l9_37.color.w;
l9_38.attenuation*=l9_15[(l9_14<3) ? l9_14 : 3];
float3 l9_48=l9_38.direction;
float3 l9_49=l9_37.direction;
float l9_50=l9_37.angleScale;
float l9_51=l9_37.angleOffset;
float l9_52=dot(l9_48,l9_49);
float l9_53=fast::clamp((l9_52*l9_50)+l9_51,0.0,1.0);
float l9_54=l9_53*l9_53;
l9_38.attenuation*=l9_54;
float l9_55=l9_37.falloffRangeSqr;
bool l9_56=l9_55>0.0;
if (l9_56)
{
float l9_57=l9_47*l9_47;
float l9_58=l9_41;
float l9_59=l9_57;
float l9_60=l9_37.falloffRangeNegInvSqrSqr;
float l9_61=10000.0;
float l9_62=l9_60;
bool l9_63=l9_62!=0.0;
if (l9_63)
{
float l9_64=l9_58*l9_58;
l9_61+=(l9_64*l9_60);
l9_61=fast::max(l9_61,0.0);
}
float l9_65=l9_61*l9_59;
l9_38.attenuation*=l9_65;
}
if ((int(sc_ShadowMapReceiver_tmp)!=0))
{
if (UserUniforms.sc_ShadowMapParams[l9_37.shadowMapParamsIndex].params[1].w>0.0)
{
int l9_66=l9_39;
float3 l9_67=-l9_38.direction;
float l9_68=evaluatePointShadowMap(l9_66,l9_67,gl_FragCoord,sc_CameraUBO,sc_ShadowTexture,sc_ShadowTextureSmpSC,UserUniforms,sc_ShadowMapTexture,sc_ShadowMapTextureSmpSC,sc_LightingUBO,varPosAndMotion,varNormalAndMotion);
int l9_69=l9_37.shadowMapParamsIndex;
float3 l9_70=UserUniforms.sc_ShadowMapParams[l9_69].params[0].xyz;
float3 l9_71=l9_70;
l9_38.color=mix(l9_71,l9_38.color,float3(l9_68));
}
}
LightingComponents l9_72=l9_12;
LightProperties l9_73=l9_38;
SurfaceProperties l9_74=param_4;
float3 l9_75=l9_13;
SurfaceProperties l9_76=l9_74;
float3 l9_77=l9_73.direction;
float l9_78=dot(l9_76.normal,l9_77);
float l9_79=fast::clamp(l9_78,0.0,1.0);
float3 l9_80=float3(l9_79);
l9_72.directDiffuse+=((l9_80*l9_73.color)*l9_73.attenuation);
SurfaceProperties l9_81=l9_74;
float3 l9_82=l9_73.direction;
float3 l9_83=l9_75;
l9_72.directSpecular+=((calculateDirectSpecular(l9_81,l9_82,l9_83,sc_RTCasterUBO)*l9_73.color)*l9_73.attenuation);
LightingComponents l9_84=l9_72;
l9_12=l9_84;
}
l9_14++;
l9_39++;
continue;
}
else
{
break;
}
}
}
if ((int(sc_ProjectiveShadowsReceiver_tmp)!=0))
{
float3 l9_85=float3(0.0);
if ((int(sc_ProjectiveShadowsReceiver_tmp)!=0))
{
float2 l9_86=abs(varShadowTex-float2(0.5));
float l9_87=fast::max(l9_86.x,l9_86.y);
float l9_88=step(l9_87,0.5);
float4 l9_89=sc_ShadowTexture.sample(sc_ShadowTextureSmpSC,varShadowTex)*l9_88;
float3 l9_90=mix(sc_DrawCallUBO.sc_ShadowColor.xyz,sc_DrawCallUBO.sc_ShadowColor.xyz*l9_89.xyz,float3(sc_DrawCallUBO.sc_ShadowColor.w));
float l9_91=l9_89.w*sc_DrawCallUBO.sc_ShadowDensity;
l9_85=mix(float3(1.0),l9_90,float3(l9_91));
}
else
{
l9_85=float3(1.0);
}
float3 l9_92=l9_85;
float3 l9_93=l9_92;
l9_12.directDiffuse*=l9_93;
l9_12.directSpecular*=l9_93;
}
if ((sc_RTReceiverUBO.sc_RayTracingReceiverEffectsMask&4)!=0)
{
float4 l9_94=gl_FragCoord;
float2 l9_95=l9_94.xy*sc_CameraUBO.sc_CurrentRenderTargetDims.zw;
float2 l9_96=l9_95;
float2 l9_97=l9_96;
float l9_98=0.0;
int l9_99;
if ((int(sc_RayTracingShadowsHasSwappedViews_tmp)!=0))
{
int l9_100=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_100=0;
}
else
{
l9_100=varStereoViewID;
}
int l9_101=l9_100;
l9_99=1-l9_101;
}
else
{
int l9_102=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_102=0;
}
else
{
l9_102=varStereoViewID;
}
int l9_103=l9_102;
l9_99=l9_103;
}
int l9_104=l9_99;
float2 l9_105=l9_97;
int l9_106=sc_RayTracingShadowsLayout_tmp;
int l9_107=l9_104;
float l9_108=l9_98;
float2 l9_109=l9_105;
int l9_110=l9_106;
int l9_111=l9_107;
float3 l9_112=float3(0.0);
if (l9_110==0)
{
l9_112=float3(l9_109,0.0);
}
else
{
if (l9_110==1)
{
l9_112=float3(l9_109.x,(l9_109.y*0.5)+(0.5-(float(l9_111)*0.5)),0.0);
}
else
{
l9_112=float3(l9_109,float(l9_111));
}
}
float3 l9_113=l9_112;
float3 l9_114=l9_113;
float4 l9_115=sc_RayTracingShadows.sample(sc_RayTracingShadowsSmpSC,l9_114.xy,bias(l9_108));
float4 l9_116=l9_115;
float4 l9_117=l9_116;
float l9_118=l9_117.x;
float l9_119=1.0-l9_118;
l9_12.directDiffuse*=l9_119;
l9_12.directSpecular*=l9_119;
}
SurfaceProperties l9_120=param_4;
float3 l9_121=l9_120.normal;
float3 l9_122=float3(0.0);
if ((sc_EnvLightMode_tmp==sc_AmbientLightMode_EnvironmentMap_tmp)||(sc_EnvLightMode_tmp==sc_AmbientLightMode_FromCamera_tmp))
{
float3 l9_123=l9_121;
float4 l9_124=float4(0.0);
if (sc_EnvLightMode_tmp==sc_AmbientLightMode_FromCamera_tmp)
{
float3 l9_125=l9_123;
float l9_126=sc_LightingUBO.sc_EnvmapRotation.y;
float2 l9_127=float2(0.0);
float l9_128=l9_125.x;
float l9_129=-l9_125.z;
float l9_130=(l9_128<0.0) ? (-1.0) : 1.0;
float l9_131=l9_130*acos(fast::clamp(l9_129/length(float2(l9_128,l9_129)),-1.0,1.0));
l9_127.x=l9_131-1.5707964;
l9_127.y=acos(l9_125.y);
l9_127/=float2(6.2831855,3.1415927);
l9_127.y=1.0-l9_127.y;
l9_127.x+=(l9_126/360.0);
l9_127.x=fract((l9_127.x+floor(l9_127.x))+1.0);
float2 l9_132=l9_127;
float2 l9_133=l9_132;
if (SC_DEVICE_CLASS_tmp>=2)
{
float2 l9_134=l9_133;
float2 l9_135=sc_LightingUBO.sc_EnvmapSpecularSize.xy;
float l9_136=5.0;
l9_133=calcSeamlessPanoramicUvsForSampling(l9_134,l9_135,l9_136);
}
float2 l9_137=l9_133;
float l9_138=13.0;
int l9_139;
if ((int(sc_EnvmapSpecularHasSwappedViews_tmp)!=0))
{
int l9_140=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_140=0;
}
else
{
l9_140=varStereoViewID;
}
int l9_141=l9_140;
l9_139=1-l9_141;
}
else
{
int l9_142=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_142=0;
}
else
{
l9_142=varStereoViewID;
}
int l9_143=l9_142;
l9_139=l9_143;
}
int l9_144=l9_139;
float2 l9_145=l9_137;
int l9_146=sc_EnvmapSpecularLayout_tmp;
int l9_147=l9_144;
float l9_148=l9_138;
float2 l9_149=l9_145;
int l9_150=l9_146;
int l9_151=l9_147;
float3 l9_152=float3(0.0);
if (l9_150==0)
{
l9_152=float3(l9_149,0.0);
}
else
{
if (l9_150==1)
{
l9_152=float3(l9_149.x,(l9_149.y*0.5)+(0.5-(float(l9_151)*0.5)),0.0);
}
else
{
l9_152=float3(l9_149,float(l9_151));
}
}
float3 l9_153=l9_152;
float3 l9_154=l9_153;
float4 l9_155=sc_EnvmapSpecular.sample(sc_EnvmapSpecularSmpSC,l9_154.xy,bias(l9_148));
float4 l9_156=l9_155;
l9_124=l9_156;
}
else
{
if ((int(sc_HasSpecularCubemap_tmp)!=0))
{
float3 l9_157=l9_123;
float l9_158=0.18000001;
float l9_159=4.5;
float3 l9_160=l9_157;
float3 l9_161=float3(((-l9_160.z)*sc_LightingUBO.sc_EnvmapRotationSinCos.y)-(l9_160.x*sc_LightingUBO.sc_EnvmapRotationSinCos.x),l9_160.y,(l9_160.z*sc_LightingUBO.sc_EnvmapRotationSinCos.x)-(l9_160.x*sc_LightingUBO.sc_EnvmapRotationSinCos.y));
l9_157=l9_161;
float3 l9_162;
if (abs(l9_157.z)<0.99000001)
{
l9_162=float3(-l9_157.y,l9_157.x,0.0);
}
else
{
l9_162=float3(0.0,-l9_157.z,l9_157.y);
}
float3 l9_163=normalize(l9_162);
float3 l9_164=cross(l9_157,l9_163);
float3 l9_165=l9_157+(((l9_163*1.0)+(l9_164*0.0))*l9_158);
float3 l9_166=l9_157+(((l9_163*(-0.5))+(l9_164*0.86602539))*l9_158);
float3 l9_167=l9_157+(((l9_163*(-0.5))-(l9_164*0.86602539))*l9_158);
float3 l9_168=l9_165;
bool l9_169=true;
float l9_170=l9_159;
float4 l9_171;
if (l9_169)
{
l9_171=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_168,level(l9_170));
}
else
{
l9_171=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_168,bias(l9_170));
}
float4 l9_172=l9_171;
float4 l9_173=l9_172;
float3 l9_174=l9_166;
bool l9_175=true;
float l9_176=l9_159;
float4 l9_177;
if (l9_175)
{
l9_177=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_174,level(l9_176));
}
else
{
l9_177=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_174,bias(l9_176));
}
float4 l9_178=l9_177;
float4 l9_179=l9_178;
float3 l9_180=l9_167;
bool l9_181=true;
float l9_182=l9_159;
float4 l9_183;
if (l9_181)
{
l9_183=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_180,level(l9_182));
}
else
{
l9_183=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_180,bias(l9_182));
}
float4 l9_184=l9_183;
float4 l9_185=l9_184;
float4 l9_186=((l9_173+l9_179)+l9_185)*0.33333334;
l9_124=l9_186;
}
else
{
float3 l9_187=l9_123;
float l9_188=sc_LightingUBO.sc_EnvmapRotation.y;
float2 l9_189=float2(0.0);
float l9_190=l9_187.x;
float l9_191=-l9_187.z;
float l9_192=(l9_190<0.0) ? (-1.0) : 1.0;
float l9_193=l9_192*acos(fast::clamp(l9_191/length(float2(l9_190,l9_191)),-1.0,1.0));
l9_189.x=l9_193-1.5707964;
l9_189.y=acos(l9_187.y);
l9_189/=float2(6.2831855,3.1415927);
l9_189.y=1.0-l9_189.y;
l9_189.x+=(l9_188/360.0);
l9_189.x=fract((l9_189.x+floor(l9_189.x))+1.0);
float2 l9_194=l9_189;
float2 l9_195=l9_194;
if ((int(sc_HasDiffuseEnvmap_tmp)!=0))
{
float2 l9_196=l9_195;
float2 l9_197=sc_LightingUBO.sc_EnvmapDiffuseSize.xy;
float l9_198=0.0;
l9_195=calcSeamlessPanoramicUvsForSampling(l9_196,l9_197,l9_198);
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x!=0u)
{
float2 l9_199=l9_195;
float l9_200=0.0;
int l9_201;
if ((int(sc_EnvmapDiffuseHasSwappedViews_tmp)!=0))
{
int l9_202=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_202=0;
}
else
{
l9_202=varStereoViewID;
}
int l9_203=l9_202;
l9_201=1-l9_203;
}
else
{
int l9_204=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_204=0;
}
else
{
l9_204=varStereoViewID;
}
int l9_205=l9_204;
l9_201=l9_205;
}
int l9_206=l9_201;
float2 l9_207=l9_199;
int l9_208=sc_EnvmapDiffuseLayout_tmp;
int l9_209=l9_206;
float l9_210=l9_200;
float2 l9_211=l9_207;
int l9_212=l9_208;
int l9_213=l9_209;
float3 l9_214=float3(0.0);
if (l9_212==0)
{
l9_214=float3(l9_211,0.0);
}
else
{
if (l9_212==1)
{
l9_214=float3(l9_211.x,(l9_211.y*0.5)+(0.5-(float(l9_213)*0.5)),0.0);
}
else
{
l9_214=float3(l9_211,float(l9_213));
}
}
float3 l9_215=l9_214;
float3 l9_216=l9_215;
float4 l9_217=sc_EnvmapDiffuse.sample(sc_EnvmapDiffuseSmpSC,l9_216.xy,level(l9_210));
float4 l9_218=l9_217;
l9_124=l9_218;
}
else
{
float2 l9_219=l9_195;
float l9_220=-13.0;
int l9_221;
if ((int(sc_EnvmapDiffuseHasSwappedViews_tmp)!=0))
{
int l9_222=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_222=0;
}
else
{
l9_222=varStereoViewID;
}
int l9_223=l9_222;
l9_221=1-l9_223;
}
else
{
int l9_224=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_224=0;
}
else
{
l9_224=varStereoViewID;
}
int l9_225=l9_224;
l9_221=l9_225;
}
int l9_226=l9_221;
float2 l9_227=l9_219;
int l9_228=sc_EnvmapDiffuseLayout_tmp;
int l9_229=l9_226;
float l9_230=l9_220;
float2 l9_231=l9_227;
int l9_232=l9_228;
int l9_233=l9_229;
float3 l9_234=float3(0.0);
if (l9_232==0)
{
l9_234=float3(l9_231,0.0);
}
else
{
if (l9_232==1)
{
l9_234=float3(l9_231.x,(l9_231.y*0.5)+(0.5-(float(l9_233)*0.5)),0.0);
}
else
{
l9_234=float3(l9_231,float(l9_233));
}
}
float3 l9_235=l9_234;
float3 l9_236=l9_235;
float4 l9_237=sc_EnvmapDiffuse.sample(sc_EnvmapDiffuseSmpSC,l9_236.xy,bias(l9_230));
float4 l9_238=l9_237;
l9_124=l9_238;
}
}
else
{
float2 l9_239=l9_195;
float l9_240=13.0;
int l9_241;
if ((int(sc_EnvmapSpecularHasSwappedViews_tmp)!=0))
{
int l9_242=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_242=0;
}
else
{
l9_242=varStereoViewID;
}
int l9_243=l9_242;
l9_241=1-l9_243;
}
else
{
int l9_244=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_244=0;
}
else
{
l9_244=varStereoViewID;
}
int l9_245=l9_244;
l9_241=l9_245;
}
int l9_246=l9_241;
float2 l9_247=l9_239;
int l9_248=sc_EnvmapSpecularLayout_tmp;
int l9_249=l9_246;
float l9_250=l9_240;
float2 l9_251=l9_247;
int l9_252=l9_248;
int l9_253=l9_249;
float3 l9_254=float3(0.0);
if (l9_252==0)
{
l9_254=float3(l9_251,0.0);
}
else
{
if (l9_252==1)
{
l9_254=float3(l9_251.x,(l9_251.y*0.5)+(0.5-(float(l9_253)*0.5)),0.0);
}
else
{
l9_254=float3(l9_251,float(l9_253));
}
}
float3 l9_255=l9_254;
float3 l9_256=l9_255;
float4 l9_257=sc_EnvmapSpecular.sample(sc_EnvmapSpecularSmpSC,l9_256.xy,bias(l9_250));
float4 l9_258=l9_257;
l9_124=l9_258;
}
}
}
float4 l9_259=l9_124;
float3 l9_260=l9_259.xyz*(1.0/fast::max(l9_259.w,0.0039215689));
float3 l9_261=l9_260*sc_LightingUBO.sc_EnvmapExposure;
l9_122=l9_261;
}
else
{
if (sc_EnvLightMode_tmp==sc_AmbientLightMode_SphericalHarmonics_tmp)
{
float3 l9_262=sc_LightingUBO.sc_Sh[0];
float3 l9_263=sc_LightingUBO.sc_Sh[1];
float3 l9_264=sc_LightingUBO.sc_Sh[2];
float3 l9_265=sc_LightingUBO.sc_Sh[3];
float3 l9_266=sc_LightingUBO.sc_Sh[4];
float3 l9_267=sc_LightingUBO.sc_Sh[5];
float3 l9_268=sc_LightingUBO.sc_Sh[6];
float3 l9_269=sc_LightingUBO.sc_Sh[7];
float3 l9_270=sc_LightingUBO.sc_Sh[8];
float3 l9_271=-l9_121;
float l9_272=0.0;
l9_272=l9_271.x;
float l9_273=l9_271.y;
float l9_274=l9_271.z;
float l9_275=l9_272*l9_272;
float l9_276=l9_273*l9_273;
float l9_277=l9_274*l9_274;
float l9_278=l9_272*l9_273;
float l9_279=l9_273*l9_274;
float l9_280=l9_272*l9_274;
float3 l9_281=((((((l9_270*0.42904299)*(l9_275-l9_276))+((l9_268*0.74312502)*l9_277))+(l9_262*0.88622701))-(l9_268*0.24770799))+((((l9_266*l9_278)+(l9_269*l9_280))+(l9_267*l9_279))*0.85808599))+((((l9_265*l9_272)+(l9_263*l9_273))+(l9_264*l9_274))*1.0233279);
l9_122=l9_281*sc_LightingUBO.sc_ShIntensity;
}
}
if ((sc_RTReceiverUBO.sc_RayTracingReceiverEffectsMask&2)!=0)
{
float4 l9_282=gl_FragCoord;
float2 l9_283=l9_282.xy*sc_CameraUBO.sc_CurrentRenderTargetDims.zw;
float2 l9_284=l9_283;
float2 l9_285=l9_284;
float l9_286=0.0;
int l9_287;
if ((int(sc_RayTracingGlobalIlluminationHasSwappedViews_tmp)!=0))
{
int l9_288=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_288=0;
}
else
{
l9_288=varStereoViewID;
}
int l9_289=l9_288;
l9_287=1-l9_289;
}
else
{
int l9_290=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_290=0;
}
else
{
l9_290=varStereoViewID;
}
int l9_291=l9_290;
l9_287=l9_291;
}
int l9_292=l9_287;
float2 l9_293=l9_285;
int l9_294=sc_RayTracingGlobalIlluminationLayout_tmp;
int l9_295=l9_292;
float l9_296=l9_286;
float2 l9_297=l9_293;
int l9_298=l9_294;
int l9_299=l9_295;
float3 l9_300=float3(0.0);
if (l9_298==0)
{
l9_300=float3(l9_297,0.0);
}
else
{
if (l9_298==1)
{
l9_300=float3(l9_297.x,(l9_297.y*0.5)+(0.5-(float(l9_299)*0.5)),0.0);
}
else
{
l9_300=float3(l9_297,float(l9_299));
}
}
float3 l9_301=l9_300;
float3 l9_302=l9_301;
float4 l9_303=sc_RayTracingGlobalIllumination.sample(sc_RayTracingGlobalIlluminationSmpSC,l9_302.xy,bias(l9_296));
float4 l9_304=l9_303;
float4 l9_305=l9_304;
float4 l9_306=l9_305;
l9_122=mix(l9_122,l9_306.xyz,float3(l9_306.w));
}
if (sc_AmbientLightsCount_tmp>0)
{
if (sc_AmbientLightMode0_tmp==sc_AmbientLightMode_Constant_tmp)
{
l9_122+=(sc_LightingUBO.sc_AmbientLights[0].color*sc_LightingUBO.sc_AmbientLights[0].intensity);
}
else
{
l9_122.x+=(1e-06*sc_LightingUBO.sc_AmbientLights[0].color.x);
}
}
if (sc_AmbientLightsCount_tmp>1)
{
if (sc_AmbientLightMode1_tmp==sc_AmbientLightMode_Constant_tmp)
{
l9_122+=(sc_LightingUBO.sc_AmbientLights[1].color*sc_LightingUBO.sc_AmbientLights[1].intensity);
}
else
{
l9_122.x+=(1e-06*sc_LightingUBO.sc_AmbientLights[1].color.x);
}
}
if (sc_AmbientLightsCount_tmp>2)
{
if (sc_AmbientLightMode2_tmp==sc_AmbientLightMode_Constant_tmp)
{
l9_122+=(sc_LightingUBO.sc_AmbientLights[2].color*sc_LightingUBO.sc_AmbientLights[2].intensity);
}
else
{
l9_122.x+=(1e-06*sc_LightingUBO.sc_AmbientLights[2].color.x);
}
}
if ((int(sc_LightEstimation_tmp)!=0))
{
float3 l9_307=l9_121;
float3 l9_308=sc_LightingUBO.sc_LightEstimationData.ambientLight;
sc_SphericalGaussianLight_t l9_309;
float l9_310;
int l9_311=0;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (l9_311<sc_LightEstimationSGCount_tmp)
{
l9_309.color=sc_LightingUBO.sc_LightEstimationData.sg[l9_311].color;
l9_309.sharpness=sc_LightingUBO.sc_LightEstimationData.sg[l9_311].sharpness;
l9_309.axis=sc_LightingUBO.sc_LightEstimationData.sg[l9_311].axis;
float3 l9_312=l9_307;
float l9_313=dot(l9_309.axis,l9_312);
float l9_314=l9_309.sharpness;
float l9_315=0.36000001;
float l9_316=1.0/(4.0*l9_315);
float l9_317=exp(-l9_314);
float l9_318=l9_317*l9_317;
float l9_319=1.0/l9_314;
float l9_320=(1.0+(2.0*l9_318))-l9_319;
float l9_321=((l9_317-l9_318)*l9_319)-l9_318;
float l9_322=sqrt(1.0-l9_320);
float l9_323=l9_315*l9_313;
float l9_324=l9_316*l9_322;
float l9_325=l9_323+l9_324;
float l9_326=l9_313;
float l9_327=fast::clamp(l9_326,0.0,1.0);
float l9_328=l9_327;
if (step(abs(l9_323),l9_324)>0.5)
{
l9_310=(l9_325*l9_325)/l9_322;
}
else
{
l9_310=l9_328;
}
l9_328=l9_310;
float l9_329=(l9_320*l9_328)+l9_321;
sc_SphericalGaussianLight_t l9_330=l9_309;
float3 l9_331=(l9_330.color/float3(l9_330.sharpness))*6.2831855;
float3 l9_332=(l9_331*l9_329)/float3(3.1415927);
l9_308+=l9_332;
l9_311++;
continue;
}
else
{
break;
}
}
float3 l9_333=l9_308;
l9_122+=l9_333;
}
float3 l9_334=l9_122;
float3 l9_335=l9_334;
l9_12.indirectDiffuse=l9_335;
SurfaceProperties l9_336=param_4;
float3 l9_337=l9_13;
float3 l9_338=float3(0.0);
if ((sc_EnvLightMode_tmp==sc_AmbientLightMode_EnvironmentMap_tmp)||(sc_EnvLightMode_tmp==sc_AmbientLightMode_FromCamera_tmp))
{
SurfaceProperties l9_339=l9_336;
float3 l9_340=l9_337;
float3 l9_341=l9_339.normal;
float3 l9_342=reflect(-l9_340,l9_341);
float3 l9_343=l9_341;
float3 l9_344=l9_342;
float l9_345=l9_339.roughness;
l9_342=getSpecularDominantDir(l9_343,l9_344,l9_345);
float l9_346=l9_339.roughness;
float l9_347=pow(l9_346,0.66666669);
float l9_348=fast::clamp(l9_347,0.0,1.0);
float l9_349=l9_348*5.0;
float l9_350=l9_349;
float l9_351=l9_350;
float3 l9_352=l9_342;
float l9_353=l9_351;
float3 l9_354=l9_352;
float l9_355=l9_353;
float4 l9_356=float4(0.0);
if ((int(sc_HasSpecularCubemap_tmp)!=0))
{
float3 l9_357=l9_354;
float3 l9_358=float3(((-l9_357.z)*sc_LightingUBO.sc_EnvmapRotationSinCos.y)-(l9_357.x*sc_LightingUBO.sc_EnvmapRotationSinCos.x),l9_357.y,(l9_357.z*sc_LightingUBO.sc_EnvmapRotationSinCos.x)-(l9_357.x*sc_LightingUBO.sc_EnvmapRotationSinCos.y));
float3 l9_359=l9_358;
bool l9_360=true;
float l9_361=l9_355;
float4 l9_362;
if (l9_360)
{
l9_362=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_359,level(l9_361));
}
else
{
l9_362=sc_SpecularCubemap.sample(sc_SpecularCubemapSmpSC,l9_359,bias(l9_361));
}
float4 l9_363=l9_362;
l9_356=l9_363;
}
else
{
float3 l9_364=l9_354;
float l9_365=sc_LightingUBO.sc_EnvmapRotation.y;
float2 l9_366=float2(0.0);
float l9_367=l9_364.x;
float l9_368=-l9_364.z;
float l9_369=(l9_367<0.0) ? (-1.0) : 1.0;
float l9_370=l9_369*acos(fast::clamp(l9_368/length(float2(l9_367,l9_368)),-1.0,1.0));
l9_366.x=l9_370-1.5707964;
l9_366.y=acos(l9_364.y);
l9_366/=float2(6.2831855,3.1415927);
l9_366.y=1.0-l9_366.y;
l9_366.x+=(l9_365/360.0);
l9_366.x=fract((l9_366.x+floor(l9_366.x))+1.0);
float2 l9_371=l9_366;
float2 l9_372=l9_371;
if (SC_DEVICE_CLASS_tmp>=2)
{
float l9_373=floor(l9_355);
float l9_374=ceil(l9_355);
float l9_375=l9_355-l9_373;
float2 l9_376=l9_372;
float2 l9_377=sc_LightingUBO.sc_EnvmapSpecularSize.xy;
float l9_378=l9_373;
float2 l9_379=calcSeamlessPanoramicUvsForSampling(l9_376,l9_377,l9_378);
float2 l9_380=l9_379;
float l9_381=l9_373;
float2 l9_382=l9_380;
float l9_383=l9_381;
int l9_384;
if ((int(sc_EnvmapSpecularHasSwappedViews_tmp)!=0))
{
int l9_385=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_385=0;
}
else
{
l9_385=varStereoViewID;
}
int l9_386=l9_385;
l9_384=1-l9_386;
}
else
{
int l9_387=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_387=0;
}
else
{
l9_387=varStereoViewID;
}
int l9_388=l9_387;
l9_384=l9_388;
}
int l9_389=l9_384;
float2 l9_390=l9_382;
int l9_391=sc_EnvmapSpecularLayout_tmp;
int l9_392=l9_389;
float l9_393=l9_383;
float2 l9_394=l9_390;
int l9_395=l9_391;
int l9_396=l9_392;
float3 l9_397=float3(0.0);
if (l9_395==0)
{
l9_397=float3(l9_394,0.0);
}
else
{
if (l9_395==1)
{
l9_397=float3(l9_394.x,(l9_394.y*0.5)+(0.5-(float(l9_396)*0.5)),0.0);
}
else
{
l9_397=float3(l9_394,float(l9_396));
}
}
float3 l9_398=l9_397;
float3 l9_399=l9_398;
float4 l9_400=sc_EnvmapSpecular.sample(sc_EnvmapSpecularSmpSC,l9_399.xy,level(l9_393));
float4 l9_401=l9_400;
float4 l9_402=l9_401;
float4 l9_403=l9_402;
float2 l9_404=l9_372;
float2 l9_405=sc_LightingUBO.sc_EnvmapSpecularSize.xy;
float l9_406=l9_374;
float2 l9_407=calcSeamlessPanoramicUvsForSampling(l9_404,l9_405,l9_406);
float2 l9_408=l9_407;
float l9_409=l9_374;
float2 l9_410=l9_408;
float l9_411=l9_409;
int l9_412;
if ((int(sc_EnvmapSpecularHasSwappedViews_tmp)!=0))
{
int l9_413=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_413=0;
}
else
{
l9_413=varStereoViewID;
}
int l9_414=l9_413;
l9_412=1-l9_414;
}
else
{
int l9_415=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_415=0;
}
else
{
l9_415=varStereoViewID;
}
int l9_416=l9_415;
l9_412=l9_416;
}
int l9_417=l9_412;
float2 l9_418=l9_410;
int l9_419=sc_EnvmapSpecularLayout_tmp;
int l9_420=l9_417;
float l9_421=l9_411;
float2 l9_422=l9_418;
int l9_423=l9_419;
int l9_424=l9_420;
float3 l9_425=float3(0.0);
if (l9_423==0)
{
l9_425=float3(l9_422,0.0);
}
else
{
if (l9_423==1)
{
l9_425=float3(l9_422.x,(l9_422.y*0.5)+(0.5-(float(l9_424)*0.5)),0.0);
}
else
{
l9_425=float3(l9_422,float(l9_424));
}
}
float3 l9_426=l9_425;
float3 l9_427=l9_426;
float4 l9_428=sc_EnvmapSpecular.sample(sc_EnvmapSpecularSmpSC,l9_427.xy,level(l9_421));
float4 l9_429=l9_428;
float4 l9_430=l9_429;
float4 l9_431=l9_430;
l9_356=mix(l9_403,l9_431,float4(l9_375));
}
else
{
float2 l9_432=l9_372;
float l9_433=l9_355;
float2 l9_434=l9_432;
float l9_435=l9_433;
int l9_436;
if ((int(sc_EnvmapSpecularHasSwappedViews_tmp)!=0))
{
int l9_437=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_437=0;
}
else
{
l9_437=varStereoViewID;
}
int l9_438=l9_437;
l9_436=1-l9_438;
}
else
{
int l9_439=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_439=0;
}
else
{
l9_439=varStereoViewID;
}
int l9_440=l9_439;
l9_436=l9_440;
}
int l9_441=l9_436;
float2 l9_442=l9_434;
int l9_443=sc_EnvmapSpecularLayout_tmp;
int l9_444=l9_441;
float l9_445=l9_435;
float2 l9_446=l9_442;
int l9_447=l9_443;
int l9_448=l9_444;
float3 l9_449=float3(0.0);
if (l9_447==0)
{
l9_449=float3(l9_446,0.0);
}
else
{
if (l9_447==1)
{
l9_449=float3(l9_446.x,(l9_446.y*0.5)+(0.5-(float(l9_448)*0.5)),0.0);
}
else
{
l9_449=float3(l9_446,float(l9_448));
}
}
float3 l9_450=l9_449;
float3 l9_451=l9_450;
float4 l9_452=sc_EnvmapSpecular.sample(sc_EnvmapSpecularSmpSC,l9_451.xy,level(l9_445));
float4 l9_453=l9_452;
float4 l9_454=l9_453;
l9_356=l9_454;
}
}
float4 l9_455=l9_356;
float3 l9_456=l9_455.xyz*(1.0/fast::max(l9_455.w,0.0039215689));
float3 l9_457=l9_456;
float3 l9_458=l9_457*sc_LightingUBO.sc_EnvmapExposure;
l9_458.x+=sc_CameraUBO.sc_UniformConstants.x;
float3 l9_459=l9_458;
float3 l9_460=l9_459;
if ((sc_RTReceiverUBO.sc_RayTracingReceiverEffectsMask&1)!=0)
{
float4 l9_461=gl_FragCoord;
float2 l9_462=l9_461.xy*sc_CameraUBO.sc_CurrentRenderTargetDims.zw;
float2 l9_463=l9_462;
float2 l9_464=l9_463;
float l9_465=0.0;
int l9_466;
if ((int(sc_RayTracingReflectionsHasSwappedViews_tmp)!=0))
{
int l9_467=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_467=0;
}
else
{
l9_467=varStereoViewID;
}
int l9_468=l9_467;
l9_466=1-l9_468;
}
else
{
int l9_469=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_469=0;
}
else
{
l9_469=varStereoViewID;
}
int l9_470=l9_469;
l9_466=l9_470;
}
int l9_471=l9_466;
float2 l9_472=l9_464;
int l9_473=sc_RayTracingReflectionsLayout_tmp;
int l9_474=l9_471;
float l9_475=l9_465;
float2 l9_476=l9_472;
int l9_477=l9_473;
int l9_478=l9_474;
float3 l9_479=float3(0.0);
if (l9_477==0)
{
l9_479=float3(l9_476,0.0);
}
else
{
if (l9_477==1)
{
l9_479=float3(l9_476.x,(l9_476.y*0.5)+(0.5-(float(l9_478)*0.5)),0.0);
}
else
{
l9_479=float3(l9_476,float(l9_478));
}
}
float3 l9_480=l9_479;
float3 l9_481=l9_480;
float4 l9_482=sc_RayTracingReflections.sample(sc_RayTracingReflectionsSmpSC,l9_481.xy,bias(l9_475));
float4 l9_483=l9_482;
float4 l9_484=l9_483;
float4 l9_485=l9_484;
l9_460=mix(l9_460,l9_485.xyz,float3(l9_485.w));
}
float l9_486=abs(dot(l9_341,l9_340));
SurfaceProperties l9_487=l9_339;
float l9_488=l9_486;
float3 l9_489=l9_460*envBRDFApprox(l9_487,l9_488);
l9_338+=l9_489;
}
if ((int(sc_LightEstimation_tmp)!=0))
{
SurfaceProperties l9_490=l9_336;
float3 l9_491=l9_337;
float l9_492=fast::clamp(l9_490.roughness*l9_490.roughness,0.0099999998,1.0);
float3 l9_493=sc_LightingUBO.sc_LightEstimationData.ambientLight*l9_490.specColor;
sc_SphericalGaussianLight_t l9_494;
sc_SphericalGaussianLight_t l9_495;
sc_SphericalGaussianLight_t l9_496;
int l9_497=0;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (l9_497<sc_LightEstimationSGCount_tmp)
{
l9_494.color=sc_LightingUBO.sc_LightEstimationData.sg[l9_497].color;
l9_494.sharpness=sc_LightingUBO.sc_LightEstimationData.sg[l9_497].sharpness;
l9_494.axis=sc_LightingUBO.sc_LightEstimationData.sg[l9_497].axis;
float3 l9_498=l9_490.normal;
float l9_499=l9_492;
float3 l9_500=l9_491;
float3 l9_501=l9_490.specColor;
float3 l9_502=l9_498;
float l9_503=l9_499;
l9_495.axis=l9_502;
float l9_504=l9_503*l9_503;
l9_495.sharpness=2.0/l9_504;
l9_495.color=float3(1.0/(3.1415927*l9_504));
sc_SphericalGaussianLight_t l9_505=l9_495;
sc_SphericalGaussianLight_t l9_506=l9_505;
sc_SphericalGaussianLight_t l9_507=l9_506;
float3 l9_508=l9_500;
l9_496.axis=reflect(-l9_508,l9_507.axis);
l9_496.color=l9_507.color;
l9_496.sharpness=l9_507.sharpness;
l9_496.sharpness/=(4.0*fast::max(dot(l9_507.axis,l9_508),9.9999997e-05));
sc_SphericalGaussianLight_t l9_509=l9_496;
sc_SphericalGaussianLight_t l9_510=l9_509;
sc_SphericalGaussianLight_t l9_511=l9_510;
sc_SphericalGaussianLight_t l9_512=l9_494;
float l9_513=length((l9_511.axis*l9_511.sharpness)+(l9_512.axis*l9_512.sharpness));
float3 l9_514=(l9_511.color*exp((l9_513-l9_511.sharpness)-l9_512.sharpness))*l9_512.color;
float l9_515=1.0-exp((-2.0)*l9_513);
float3 l9_516=((l9_514*6.2831855)*l9_515)/float3(l9_513);
float3 l9_517=l9_516;
float3 l9_518=l9_510.axis;
float l9_519=l9_499*l9_499;
float l9_520=dot(l9_498,l9_518);
float l9_521=fast::clamp(l9_520,0.0,1.0);
float l9_522=l9_521;
float l9_523=dot(l9_498,l9_500);
float l9_524=fast::clamp(l9_523,0.0,1.0);
float l9_525=l9_524;
float3 l9_526=normalize(l9_510.axis+l9_500);
float l9_527=l9_519;
float l9_528=l9_522;
float l9_529=1.0/(l9_528+sqrt(l9_527+(((1.0-l9_527)*l9_528)*l9_528)));
float l9_530=l9_519;
float l9_531=l9_525;
float l9_532=1.0/(l9_531+sqrt(l9_530+(((1.0-l9_530)*l9_531)*l9_531)));
l9_517*=(l9_529*l9_532);
float l9_533=dot(l9_518,l9_526);
float l9_534=fast::clamp(l9_533,0.0,1.0);
float l9_535=pow(1.0-l9_534,5.0);
l9_517*=(l9_501+((float3(1.0)-l9_501)*l9_535));
l9_517*=l9_522;
float3 l9_536=l9_517;
l9_493+=l9_536;
l9_497++;
continue;
}
else
{
break;
}
}
float3 l9_537=l9_493;
l9_338+=l9_537;
}
float3 l9_538=l9_338;
l9_12.indirectSpecular=l9_538;
LightingComponents l9_539=l9_12;
LightingComponents lighting=l9_539;
if (sc_BlendMode_tmp==9)
{
lighting.directDiffuse=float3(0.0);
lighting.indirectDiffuse=float3(0.0);
float4 l9_540=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_541=sc_FragData0;
l9_540=l9_541;
}
else
{
float4 l9_542=gl_FragCoord;
float2 l9_543=l9_542.xy*sc_CameraUBO.sc_CurrentRenderTargetDims.zw;
float2 l9_544=l9_543;
float2 l9_545=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_546=1;
int l9_547=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_547=0;
}
else
{
l9_547=varStereoViewID;
}
int l9_548=l9_547;
int l9_549=l9_548;
float3 l9_550=float3(l9_544,0.0);
int l9_551=l9_546;
int l9_552=l9_549;
if (l9_551==1)
{
l9_550.y=((2.0*l9_550.y)+float(l9_552))-1.0;
}
float2 l9_553=l9_550.xy;
l9_545=l9_553;
}
else
{
l9_545=l9_544;
}
float2 l9_554=l9_545;
float2 l9_555=l9_554;
float2 l9_556=l9_555;
float2 l9_557=l9_556;
float l9_558=0.0;
int l9_559;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_560=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_560=0;
}
else
{
l9_560=varStereoViewID;
}
int l9_561=l9_560;
l9_559=1-l9_561;
}
else
{
int l9_562=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_562=0;
}
else
{
l9_562=varStereoViewID;
}
int l9_563=l9_562;
l9_559=l9_563;
}
int l9_564=l9_559;
float2 l9_565=l9_557;
int l9_566=sc_ScreenTextureLayout_tmp;
int l9_567=l9_564;
float l9_568=l9_558;
float2 l9_569=l9_565;
int l9_570=l9_566;
int l9_571=l9_567;
float3 l9_572=float3(0.0);
if (l9_570==0)
{
l9_572=float3(l9_569,0.0);
}
else
{
if (l9_570==1)
{
l9_572=float3(l9_569.x,(l9_569.y*0.5)+(0.5-(float(l9_571)*0.5)),0.0);
}
else
{
l9_572=float3(l9_569,float(l9_571));
}
}
float3 l9_573=l9_572;
float3 l9_574=l9_573;
float4 l9_575=sc_ScreenTexture.sample(sc_ScreenTextureSmpSC,l9_574.xy,bias(l9_568));
float4 l9_576=l9_575;
float4 l9_577=l9_576;
l9_540=l9_577;
}
float4 l9_578=l9_540;
float3 param_5=l9_578.xyz;
float3 l9_579;
if (SC_DEVICE_CLASS_tmp>=2)
{
l9_579=float3(pow(param_5.x,2.2),pow(param_5.y,2.2),pow(param_5.z,2.2));
}
else
{
l9_579=param_5*param_5;
}
float3 l9_580=l9_579;
float3 framebuffer=l9_580;
lighting.transmitted=framebuffer*mix(float3(1.0),surfaceProperties.albedo,float3(surfaceProperties.opacity));
surfaceProperties.opacity=1.0;
}
bool enablePremultipliedAlpha=false;
if (sc_BlendMode_tmp==4)
{
enablePremultipliedAlpha=true;
}
SurfaceProperties param_6=surfaceProperties;
LightingComponents param_7=lighting;
bool param_8=enablePremultipliedAlpha;
float3 l9_581=param_6.albedo*(param_7.directDiffuse+(param_7.indirectDiffuse*param_6.ao));
float3 l9_582=param_7.directSpecular+(param_7.indirectSpecular*param_6.specularAo);
float3 l9_583=param_6.emissive;
float3 l9_584=param_7.transmitted;
if (param_8)
{
float l9_585=param_6.opacity;
l9_581*=srgbToLinear(l9_585);
}
float3 l9_586=((l9_581+l9_582)+l9_583)+l9_584;
float3 l9_587=l9_586;
float4 Output=float4(l9_587,surfaceProperties.opacity);
if ((int(sc_IsEditor_tmp)!=0))
{
Output.x+=((surfaceProperties.ao.x*surfaceProperties.specularAo.x)*9.9999997e-06);
}
if (sc_RTCasterUBO.sc_RayTracingCasterConfiguration.x!=0u)
{
return Output;
}
if (sc_BlendMode_tmp!=1)
{
float3 param_9=Output.xyz;
float l9_588=1.8;
float l9_589=1.4;
float l9_590=0.5;
float l9_591=1.5;
float3 l9_592=(param_9*((param_9*l9_588)+float3(l9_589)))/((param_9*((param_9*l9_588)+float3(l9_590)))+float3(l9_591));
Output=float4(l9_592.x,l9_592.y,l9_592.z,Output.w);
}
float3 param_10=Output.xyz;
float l9_593=param_10.x;
float l9_594=param_10.y;
float l9_595=param_10.z;
float3 l9_596=float3(linearToSrgb(l9_593),linearToSrgb(l9_594),linearToSrgb(l9_595));
Output=float4(l9_596.x,l9_596.y,l9_596.z,Output.w);
return Output;
}
float4 sc_ApplyShadingRateSimulation(thread const float4& col,thread float4& gl_FragCoord)
{
if (sc_SimulatedShadingRate_tmp==0)
{
return col;
}
float2 block=float2(float(1<<(sc_SimulatedShadingRate_tmp/3)),float(1<<(sc_SimulatedShadingRate_tmp%3)));
float4 l9_0=gl_FragCoord;
float2 p=floor(l9_0.xy);
float2 m=mod(p,float2(2.0))*step(float2(2.0),block);
float4 row=col-(dfdx(col)*m.x);
float4 anchor=row-(dfdy(row)*m.y);
if (block.x>2.0)
{
float2 target=floor(p/block)*block;
int lane=-1;
uint i=0u;
for (int snapLoopIndex=0; snapLoopIndex==0; snapLoopIndex+=0)
{
if (i<32u)
{
float2 lanePos=simd_shuffle(p+float2(1.0),i)-float2(1.0);
if ((lane<0)&&all(lanePos==target))
{
lane=int(i);
}
i++;
continue;
}
else
{
break;
}
}
float4 far=simd_shuffle(anchor,uint(max(lane,0)));
bool4 l9_1=bool4(lane>=0);
anchor=float4(l9_1.x ? far.x : anchor.x,l9_1.y ? far.y : anchor.y,l9_1.z ? far.z : anchor.z,l9_1.w ? far.w : anchor.w);
}
return anchor;
}
float transformSingleColor(thread const float& original,thread const float& intMap,thread const float& target)
{
if (((sc_SoftwareBlendMode_tmp==40)||(sc_SoftwareBlendMode_tmp==43))||(sc_SoftwareBlendMode_tmp==44))
{
return original/pow(1.0-target,intMap);
}
else
{
if (sc_SoftwareBlendMode_tmp==41)
{
return original/(1.0-target);
}
else
{
if (sc_SoftwareBlendMode_tmp==42)
{
return original/pow(1.0-target,2.0-(2.0*original));
}
}
}
return 0.0;
}
float3 transformColor(thread const float& yValue,thread const float3& original,thread const float3& target,thread const float& weight,thread const float& intMap)
{
if (sc_SoftwareBlendMode_tmp==45)
{
float3 param=original;
float3 l9_0=param;
float4 l9_1;
if (l9_0.y<l9_0.z)
{
l9_1=float4(l9_0.zy,-1.0,0.66666669);
}
else
{
l9_1=float4(l9_0.yz,0.0,-0.33333334);
}
float4 l9_2=l9_1;
float4 l9_3;
if (l9_0.x<l9_2.x)
{
l9_3=float4(l9_2.xyw,l9_0.x);
}
else
{
l9_3=float4(l9_0.x,l9_2.yzx);
}
float4 l9_4=l9_3;
float l9_5=l9_4.x-fast::min(l9_4.w,l9_4.y);
float l9_6=abs(((l9_4.w-l9_4.y)/((6.0*l9_5)+1e-07))+l9_4.z);
float l9_7=l9_4.x;
float3 l9_8=float3(l9_6,l9_5,l9_7);
float3 l9_9=l9_8;
float l9_10=l9_9.z-(l9_9.y*0.5);
float l9_11=l9_9.y/((1.0-abs((2.0*l9_10)-1.0))+1e-07);
float3 l9_12=float3(l9_9.x,l9_11,l9_10);
float3 hslOrig=l9_12;
float3 res=float3(0.0);
res.x=target.x;
res.y=target.y;
res.z=hslOrig.z;
float3 param_1=res;
float l9_13=param_1.x;
float l9_14=abs((6.0*l9_13)-3.0)-1.0;
float l9_15=2.0-abs((6.0*l9_13)-2.0);
float l9_16=2.0-abs((6.0*l9_13)-4.0);
float3 l9_17=fast::clamp(float3(l9_14,l9_15,l9_16),float3(0.0),float3(1.0));
float3 l9_18=l9_17;
float l9_19=(1.0-abs((2.0*param_1.z)-1.0))*param_1.y;
l9_18=((l9_18-float3(0.5))*l9_19)+float3(param_1.z);
float3 l9_20=l9_18;
res=l9_20;
float3 resColor=mix(original,res,float3(weight));
return resColor;
}
else
{
float3 tmpColor=float3(0.0);
float param_2=yValue;
float param_3=intMap;
float param_4=target.x;
tmpColor.x=transformSingleColor(param_2,param_3,param_4);
float param_5=yValue;
float param_6=intMap;
float param_7=target.y;
tmpColor.y=transformSingleColor(param_5,param_6,param_7);
float param_8=yValue;
float param_9=intMap;
float param_10=target.z;
tmpColor.z=transformSingleColor(param_8,param_9,param_10);
tmpColor=fast::clamp(tmpColor,float3(0.0),float3(1.0));
float3 resColor_1=mix(original,tmpColor,float3(weight));
return resColor_1;
}
}
float3 definedBlend(thread const float3& a,thread const float3& b,thread int& varStereoViewID,constant userUniformsObj& UserUniforms,thread texture2d<float> intensityTexture,thread sampler intensityTextureSmpSC)
{
if (sc_SoftwareBlendMode_tmp==19)
{
return fast::max(a,b);
}
else
{
if (sc_SoftwareBlendMode_tmp==17)
{
return fast::min(a,b);
}
else
{
if (sc_SoftwareBlendMode_tmp==35)
{
return (a+b)*0.5;
}
else
{
if (sc_SoftwareBlendMode_tmp==30)
{
return fast::max((a+b)-float3(1.0),float3(0.0));
}
else
{
if (sc_SoftwareBlendMode_tmp==28)
{
return abs(a-b);
}
else
{
if (sc_SoftwareBlendMode_tmp==36)
{
return float3(1.0)-abs((float3(1.0)-a)-b);
}
else
{
if (sc_SoftwareBlendMode_tmp==29)
{
return (a+b)-((a*2.0)*b);
}
else
{
if (sc_SoftwareBlendMode_tmp==21)
{
float l9_0;
if (a.x<0.5)
{
l9_0=(2.0*a.x)*b.x;
}
else
{
l9_0=1.0-((2.0*(1.0-a.x))*(1.0-b.x));
}
float l9_1=l9_0;
float l9_2;
if (a.y<0.5)
{
l9_2=(2.0*a.y)*b.y;
}
else
{
l9_2=1.0-((2.0*(1.0-a.y))*(1.0-b.y));
}
float l9_3=l9_2;
float l9_4;
if (a.z<0.5)
{
l9_4=(2.0*a.z)*b.z;
}
else
{
l9_4=1.0-((2.0*(1.0-a.z))*(1.0-b.z));
}
return float3(l9_1,l9_3,l9_4);
}
else
{
if (sc_SoftwareBlendMode_tmp==22)
{
return (((float3(1.0)-(b*2.0))*a)*a)+((a*2.0)*b);
}
else
{
if (sc_SoftwareBlendMode_tmp==23)
{
float l9_5;
if (b.x<0.5)
{
l9_5=(2.0*b.x)*a.x;
}
else
{
l9_5=1.0-((2.0*(1.0-b.x))*(1.0-a.x));
}
float l9_6=l9_5;
float l9_7;
if (b.y<0.5)
{
l9_7=(2.0*b.y)*a.y;
}
else
{
l9_7=1.0-((2.0*(1.0-b.y))*(1.0-a.y));
}
float l9_8=l9_7;
float l9_9;
if (b.z<0.5)
{
l9_9=(2.0*b.z)*a.z;
}
else
{
l9_9=1.0-((2.0*(1.0-b.z))*(1.0-a.z));
}
return float3(l9_6,l9_8,l9_9);
}
else
{
if (sc_SoftwareBlendMode_tmp==20)
{
float l9_10;
if (b.x==1.0)
{
l9_10=b.x;
}
else
{
l9_10=fast::min(a.x/(1.0-b.x),1.0);
}
float l9_11=l9_10;
float l9_12;
if (b.y==1.0)
{
l9_12=b.y;
}
else
{
l9_12=fast::min(a.y/(1.0-b.y),1.0);
}
float l9_13=l9_12;
float l9_14;
if (b.z==1.0)
{
l9_14=b.z;
}
else
{
l9_14=fast::min(a.z/(1.0-b.z),1.0);
}
return float3(l9_11,l9_13,l9_14);
}
else
{
if (sc_SoftwareBlendMode_tmp==18)
{
float l9_15;
if (b.x==0.0)
{
l9_15=b.x;
}
else
{
l9_15=fast::max(1.0-((1.0-a.x)/b.x),0.0);
}
float l9_16=l9_15;
float l9_17;
if (b.y==0.0)
{
l9_17=b.y;
}
else
{
l9_17=fast::max(1.0-((1.0-a.y)/b.y),0.0);
}
float l9_18=l9_17;
float l9_19;
if (b.z==0.0)
{
l9_19=b.z;
}
else
{
l9_19=fast::max(1.0-((1.0-a.z)/b.z),0.0);
}
return float3(l9_16,l9_18,l9_19);
}
else
{
if (sc_SoftwareBlendMode_tmp==25)
{
float l9_20;
if (b.x<0.5)
{
l9_20=fast::max((a.x+(2.0*b.x))-1.0,0.0);
}
else
{
l9_20=fast::min(a.x+(2.0*(b.x-0.5)),1.0);
}
float l9_21=l9_20;
float l9_22;
if (b.y<0.5)
{
l9_22=fast::max((a.y+(2.0*b.y))-1.0,0.0);
}
else
{
l9_22=fast::min(a.y+(2.0*(b.y-0.5)),1.0);
}
float l9_23=l9_22;
float l9_24;
if (b.z<0.5)
{
l9_24=fast::max((a.z+(2.0*b.z))-1.0,0.0);
}
else
{
l9_24=fast::min(a.z+(2.0*(b.z-0.5)),1.0);
}
return float3(l9_21,l9_23,l9_24);
}
else
{
if (sc_SoftwareBlendMode_tmp==24)
{
float l9_25;
if (b.x<0.5)
{
float l9_26;
if ((2.0*b.x)==0.0)
{
l9_26=2.0*b.x;
}
else
{
l9_26=fast::max(1.0-((1.0-a.x)/(2.0*b.x)),0.0);
}
l9_25=l9_26;
}
else
{
float l9_27;
if ((2.0*(b.x-0.5))==1.0)
{
l9_27=2.0*(b.x-0.5);
}
else
{
l9_27=fast::min(a.x/(1.0-(2.0*(b.x-0.5))),1.0);
}
l9_25=l9_27;
}
float l9_28=l9_25;
float l9_29;
if (b.y<0.5)
{
float l9_30;
if ((2.0*b.y)==0.0)
{
l9_30=2.0*b.y;
}
else
{
l9_30=fast::max(1.0-((1.0-a.y)/(2.0*b.y)),0.0);
}
l9_29=l9_30;
}
else
{
float l9_31;
if ((2.0*(b.y-0.5))==1.0)
{
l9_31=2.0*(b.y-0.5);
}
else
{
l9_31=fast::min(a.y/(1.0-(2.0*(b.y-0.5))),1.0);
}
l9_29=l9_31;
}
float l9_32=l9_29;
float l9_33;
if (b.z<0.5)
{
float l9_34;
if ((2.0*b.z)==0.0)
{
l9_34=2.0*b.z;
}
else
{
l9_34=fast::max(1.0-((1.0-a.z)/(2.0*b.z)),0.0);
}
l9_33=l9_34;
}
else
{
float l9_35;
if ((2.0*(b.z-0.5))==1.0)
{
l9_35=2.0*(b.z-0.5);
}
else
{
l9_35=fast::min(a.z/(1.0-(2.0*(b.z-0.5))),1.0);
}
l9_33=l9_35;
}
return float3(l9_28,l9_32,l9_33);
}
else
{
if (sc_SoftwareBlendMode_tmp==26)
{
float l9_36;
if (b.x<0.5)
{
l9_36=fast::min(a.x,2.0*b.x);
}
else
{
l9_36=fast::max(a.x,2.0*(b.x-0.5));
}
float l9_37=l9_36;
float l9_38;
if (b.y<0.5)
{
l9_38=fast::min(a.y,2.0*b.y);
}
else
{
l9_38=fast::max(a.y,2.0*(b.y-0.5));
}
float l9_39=l9_38;
float l9_40;
if (b.z<0.5)
{
l9_40=fast::min(a.z,2.0*b.z);
}
else
{
l9_40=fast::max(a.z,2.0*(b.z-0.5));
}
return float3(l9_37,l9_39,l9_40);
}
else
{
if (sc_SoftwareBlendMode_tmp==27)
{
float l9_41;
if (b.x<0.5)
{
float l9_42;
if ((2.0*b.x)==0.0)
{
l9_42=2.0*b.x;
}
else
{
l9_42=fast::max(1.0-((1.0-a.x)/(2.0*b.x)),0.0);
}
l9_41=l9_42;
}
else
{
float l9_43;
if ((2.0*(b.x-0.5))==1.0)
{
l9_43=2.0*(b.x-0.5);
}
else
{
l9_43=fast::min(a.x/(1.0-(2.0*(b.x-0.5))),1.0);
}
l9_41=l9_43;
}
float l9_44=l9_41;
float l9_45;
if (b.y<0.5)
{
float l9_46;
if ((2.0*b.y)==0.0)
{
l9_46=2.0*b.y;
}
else
{
l9_46=fast::max(1.0-((1.0-a.y)/(2.0*b.y)),0.0);
}
l9_45=l9_46;
}
else
{
float l9_47;
if ((2.0*(b.y-0.5))==1.0)
{
l9_47=2.0*(b.y-0.5);
}
else
{
l9_47=fast::min(a.y/(1.0-(2.0*(b.y-0.5))),1.0);
}
l9_45=l9_47;
}
float l9_48=l9_45;
float l9_49;
if (b.z<0.5)
{
float l9_50;
if ((2.0*b.z)==0.0)
{
l9_50=2.0*b.z;
}
else
{
l9_50=fast::max(1.0-((1.0-a.z)/(2.0*b.z)),0.0);
}
l9_49=l9_50;
}
else
{
float l9_51;
if ((2.0*(b.z-0.5))==1.0)
{
l9_51=2.0*(b.z-0.5);
}
else
{
l9_51=fast::min(a.z/(1.0-(2.0*(b.z-0.5))),1.0);
}
l9_49=l9_51;
}
return float3((l9_44<0.5) ? 0.0 : 1.0,(l9_48<0.5) ? 0.0 : 1.0,(l9_49<0.5) ? 0.0 : 1.0);
}
else
{
if (sc_SoftwareBlendMode_tmp==37)
{
float l9_52;
if (b.x==1.0)
{
l9_52=b.x;
}
else
{
l9_52=fast::min((a.x*a.x)/(1.0-b.x),1.0);
}
float l9_53=l9_52;
float l9_54;
if (b.y==1.0)
{
l9_54=b.y;
}
else
{
l9_54=fast::min((a.y*a.y)/(1.0-b.y),1.0);
}
float l9_55=l9_54;
float l9_56;
if (b.z==1.0)
{
l9_56=b.z;
}
else
{
l9_56=fast::min((a.z*a.z)/(1.0-b.z),1.0);
}
return float3(l9_53,l9_55,l9_56);
}
else
{
if (sc_SoftwareBlendMode_tmp==38)
{
float l9_57;
if (a.x==1.0)
{
l9_57=a.x;
}
else
{
l9_57=fast::min((b.x*b.x)/(1.0-a.x),1.0);
}
float l9_58=l9_57;
float l9_59;
if (a.y==1.0)
{
l9_59=a.y;
}
else
{
l9_59=fast::min((b.y*b.y)/(1.0-a.y),1.0);
}
float l9_60=l9_59;
float l9_61;
if (a.z==1.0)
{
l9_61=a.z;
}
else
{
l9_61=fast::min((b.z*b.z)/(1.0-a.z),1.0);
}
return float3(l9_58,l9_60,l9_61);
}
else
{
if (sc_SoftwareBlendMode_tmp==39)
{
return (fast::min(a,b)-fast::max(a,b))+float3(1.0);
}
else
{
if (sc_SoftwareBlendMode_tmp==31)
{
float3 param=a;
float3 param_1=b;
float3 l9_62=param;
float3 l9_63=l9_62;
float4 l9_64;
if (l9_63.y<l9_63.z)
{
l9_64=float4(l9_63.zy,-1.0,0.66666669);
}
else
{
l9_64=float4(l9_63.yz,0.0,-0.33333334);
}
float4 l9_65=l9_64;
float4 l9_66;
if (l9_63.x<l9_65.x)
{
l9_66=float4(l9_65.xyw,l9_63.x);
}
else
{
l9_66=float4(l9_63.x,l9_65.yzx);
}
float4 l9_67=l9_66;
float l9_68=l9_67.x-fast::min(l9_67.w,l9_67.y);
float l9_69=abs(((l9_67.w-l9_67.y)/((6.0*l9_68)+1e-07))+l9_67.z);
float l9_70=l9_67.x;
float3 l9_71=float3(l9_69,l9_68,l9_70);
float3 l9_72=l9_71;
float l9_73=l9_72.z-(l9_72.y*0.5);
float l9_74=l9_72.y/((1.0-abs((2.0*l9_73)-1.0))+1e-07);
float3 l9_75=float3(l9_72.x,l9_74,l9_73);
float3 l9_76=l9_75;
float3 l9_77=param_1;
float3 l9_78=l9_77;
float4 l9_79;
if (l9_78.y<l9_78.z)
{
l9_79=float4(l9_78.zy,-1.0,0.66666669);
}
else
{
l9_79=float4(l9_78.yz,0.0,-0.33333334);
}
float4 l9_80=l9_79;
float4 l9_81;
if (l9_78.x<l9_80.x)
{
l9_81=float4(l9_80.xyw,l9_78.x);
}
else
{
l9_81=float4(l9_78.x,l9_80.yzx);
}
float4 l9_82=l9_81;
float l9_83=l9_82.x-fast::min(l9_82.w,l9_82.y);
float l9_84=abs(((l9_82.w-l9_82.y)/((6.0*l9_83)+1e-07))+l9_82.z);
float l9_85=l9_82.x;
float3 l9_86=float3(l9_84,l9_83,l9_85);
float3 l9_87=l9_86;
float l9_88=l9_87.z-(l9_87.y*0.5);
float l9_89=l9_87.y/((1.0-abs((2.0*l9_88)-1.0))+1e-07);
float3 l9_90=float3(l9_87.x,l9_89,l9_88);
float3 l9_91=float3(l9_90.x,l9_76.y,l9_76.z);
float l9_92=l9_91.x;
float l9_93=abs((6.0*l9_92)-3.0)-1.0;
float l9_94=2.0-abs((6.0*l9_92)-2.0);
float l9_95=2.0-abs((6.0*l9_92)-4.0);
float3 l9_96=fast::clamp(float3(l9_93,l9_94,l9_95),float3(0.0),float3(1.0));
float3 l9_97=l9_96;
float l9_98=(1.0-abs((2.0*l9_91.z)-1.0))*l9_91.y;
l9_97=((l9_97-float3(0.5))*l9_98)+float3(l9_91.z);
float3 l9_99=l9_97;
float3 l9_100=l9_99;
return l9_100;
}
else
{
if (sc_SoftwareBlendMode_tmp==32)
{
float3 param_2=a;
float3 param_3=b;
float3 l9_101=param_2;
float3 l9_102=l9_101;
float4 l9_103;
if (l9_102.y<l9_102.z)
{
l9_103=float4(l9_102.zy,-1.0,0.66666669);
}
else
{
l9_103=float4(l9_102.yz,0.0,-0.33333334);
}
float4 l9_104=l9_103;
float4 l9_105;
if (l9_102.x<l9_104.x)
{
l9_105=float4(l9_104.xyw,l9_102.x);
}
else
{
l9_105=float4(l9_102.x,l9_104.yzx);
}
float4 l9_106=l9_105;
float l9_107=l9_106.x-fast::min(l9_106.w,l9_106.y);
float l9_108=abs(((l9_106.w-l9_106.y)/((6.0*l9_107)+1e-07))+l9_106.z);
float l9_109=l9_106.x;
float3 l9_110=float3(l9_108,l9_107,l9_109);
float3 l9_111=l9_110;
float l9_112=l9_111.z-(l9_111.y*0.5);
float l9_113=l9_111.y/((1.0-abs((2.0*l9_112)-1.0))+1e-07);
float3 l9_114=float3(l9_111.x,l9_113,l9_112);
float3 l9_115=l9_114;
float l9_116=l9_115.x;
float3 l9_117=param_3;
float3 l9_118=l9_117;
float4 l9_119;
if (l9_118.y<l9_118.z)
{
l9_119=float4(l9_118.zy,-1.0,0.66666669);
}
else
{
l9_119=float4(l9_118.yz,0.0,-0.33333334);
}
float4 l9_120=l9_119;
float4 l9_121;
if (l9_118.x<l9_120.x)
{
l9_121=float4(l9_120.xyw,l9_118.x);
}
else
{
l9_121=float4(l9_118.x,l9_120.yzx);
}
float4 l9_122=l9_121;
float l9_123=l9_122.x-fast::min(l9_122.w,l9_122.y);
float l9_124=abs(((l9_122.w-l9_122.y)/((6.0*l9_123)+1e-07))+l9_122.z);
float l9_125=l9_122.x;
float3 l9_126=float3(l9_124,l9_123,l9_125);
float3 l9_127=l9_126;
float l9_128=l9_127.z-(l9_127.y*0.5);
float l9_129=l9_127.y/((1.0-abs((2.0*l9_128)-1.0))+1e-07);
float3 l9_130=float3(l9_127.x,l9_129,l9_128);
float3 l9_131=float3(l9_116,l9_130.y,l9_115.z);
float l9_132=l9_131.x;
float l9_133=abs((6.0*l9_132)-3.0)-1.0;
float l9_134=2.0-abs((6.0*l9_132)-2.0);
float l9_135=2.0-abs((6.0*l9_132)-4.0);
float3 l9_136=fast::clamp(float3(l9_133,l9_134,l9_135),float3(0.0),float3(1.0));
float3 l9_137=l9_136;
float l9_138=(1.0-abs((2.0*l9_131.z)-1.0))*l9_131.y;
l9_137=((l9_137-float3(0.5))*l9_138)+float3(l9_131.z);
float3 l9_139=l9_137;
float3 l9_140=l9_139;
return l9_140;
}
else
{
if (sc_SoftwareBlendMode_tmp==33)
{
float3 param_4=a;
float3 param_5=b;
float3 l9_141=param_5;
float3 l9_142=l9_141;
float4 l9_143;
if (l9_142.y<l9_142.z)
{
l9_143=float4(l9_142.zy,-1.0,0.66666669);
}
else
{
l9_143=float4(l9_142.yz,0.0,-0.33333334);
}
float4 l9_144=l9_143;
float4 l9_145;
if (l9_142.x<l9_144.x)
{
l9_145=float4(l9_144.xyw,l9_142.x);
}
else
{
l9_145=float4(l9_142.x,l9_144.yzx);
}
float4 l9_146=l9_145;
float l9_147=l9_146.x-fast::min(l9_146.w,l9_146.y);
float l9_148=abs(((l9_146.w-l9_146.y)/((6.0*l9_147)+1e-07))+l9_146.z);
float l9_149=l9_146.x;
float3 l9_150=float3(l9_148,l9_147,l9_149);
float3 l9_151=l9_150;
float l9_152=l9_151.z-(l9_151.y*0.5);
float l9_153=l9_151.y/((1.0-abs((2.0*l9_152)-1.0))+1e-07);
float3 l9_154=float3(l9_151.x,l9_153,l9_152);
float3 l9_155=l9_154;
float l9_156=l9_155.x;
float l9_157=l9_155.y;
float3 l9_158=param_4;
float3 l9_159=l9_158;
float4 l9_160;
if (l9_159.y<l9_159.z)
{
l9_160=float4(l9_159.zy,-1.0,0.66666669);
}
else
{
l9_160=float4(l9_159.yz,0.0,-0.33333334);
}
float4 l9_161=l9_160;
float4 l9_162;
if (l9_159.x<l9_161.x)
{
l9_162=float4(l9_161.xyw,l9_159.x);
}
else
{
l9_162=float4(l9_159.x,l9_161.yzx);
}
float4 l9_163=l9_162;
float l9_164=l9_163.x-fast::min(l9_163.w,l9_163.y);
float l9_165=abs(((l9_163.w-l9_163.y)/((6.0*l9_164)+1e-07))+l9_163.z);
float l9_166=l9_163.x;
float3 l9_167=float3(l9_165,l9_164,l9_166);
float3 l9_168=l9_167;
float l9_169=l9_168.z-(l9_168.y*0.5);
float l9_170=l9_168.y/((1.0-abs((2.0*l9_169)-1.0))+1e-07);
float3 l9_171=float3(l9_168.x,l9_170,l9_169);
float3 l9_172=float3(l9_156,l9_157,l9_171.z);
float l9_173=l9_172.x;
float l9_174=abs((6.0*l9_173)-3.0)-1.0;
float l9_175=2.0-abs((6.0*l9_173)-2.0);
float l9_176=2.0-abs((6.0*l9_173)-4.0);
float3 l9_177=fast::clamp(float3(l9_174,l9_175,l9_176),float3(0.0),float3(1.0));
float3 l9_178=l9_177;
float l9_179=(1.0-abs((2.0*l9_172.z)-1.0))*l9_172.y;
l9_178=((l9_178-float3(0.5))*l9_179)+float3(l9_172.z);
float3 l9_180=l9_178;
float3 l9_181=l9_180;
return l9_181;
}
else
{
if (sc_SoftwareBlendMode_tmp==34)
{
float3 param_6=a;
float3 param_7=b;
float3 l9_182=param_6;
float3 l9_183=l9_182;
float4 l9_184;
if (l9_183.y<l9_183.z)
{
l9_184=float4(l9_183.zy,-1.0,0.66666669);
}
else
{
l9_184=float4(l9_183.yz,0.0,-0.33333334);
}
float4 l9_185=l9_184;
float4 l9_186;
if (l9_183.x<l9_185.x)
{
l9_186=float4(l9_185.xyw,l9_183.x);
}
else
{
l9_186=float4(l9_183.x,l9_185.yzx);
}
float4 l9_187=l9_186;
float l9_188=l9_187.x-fast::min(l9_187.w,l9_187.y);
float l9_189=abs(((l9_187.w-l9_187.y)/((6.0*l9_188)+1e-07))+l9_187.z);
float l9_190=l9_187.x;
float3 l9_191=float3(l9_189,l9_188,l9_190);
float3 l9_192=l9_191;
float l9_193=l9_192.z-(l9_192.y*0.5);
float l9_194=l9_192.y/((1.0-abs((2.0*l9_193)-1.0))+1e-07);
float3 l9_195=float3(l9_192.x,l9_194,l9_193);
float3 l9_196=l9_195;
float l9_197=l9_196.x;
float l9_198=l9_196.y;
float3 l9_199=param_7;
float3 l9_200=l9_199;
float4 l9_201;
if (l9_200.y<l9_200.z)
{
l9_201=float4(l9_200.zy,-1.0,0.66666669);
}
else
{
l9_201=float4(l9_200.yz,0.0,-0.33333334);
}
float4 l9_202=l9_201;
float4 l9_203;
if (l9_200.x<l9_202.x)
{
l9_203=float4(l9_202.xyw,l9_200.x);
}
else
{
l9_203=float4(l9_200.x,l9_202.yzx);
}
float4 l9_204=l9_203;
float l9_205=l9_204.x-fast::min(l9_204.w,l9_204.y);
float l9_206=abs(((l9_204.w-l9_204.y)/((6.0*l9_205)+1e-07))+l9_204.z);
float l9_207=l9_204.x;
float3 l9_208=float3(l9_206,l9_205,l9_207);
float3 l9_209=l9_208;
float l9_210=l9_209.z-(l9_209.y*0.5);
float l9_211=l9_209.y/((1.0-abs((2.0*l9_210)-1.0))+1e-07);
float3 l9_212=float3(l9_209.x,l9_211,l9_210);
float3 l9_213=float3(l9_197,l9_198,l9_212.z);
float l9_214=l9_213.x;
float l9_215=abs((6.0*l9_214)-3.0)-1.0;
float l9_216=2.0-abs((6.0*l9_214)-2.0);
float l9_217=2.0-abs((6.0*l9_214)-4.0);
float3 l9_218=fast::clamp(float3(l9_215,l9_216,l9_217),float3(0.0),float3(1.0));
float3 l9_219=l9_218;
float l9_220=(1.0-abs((2.0*l9_213.z)-1.0))*l9_213.y;
l9_219=((l9_219-float3(0.5))*l9_220)+float3(l9_213.z);
float3 l9_221=l9_219;
float3 l9_222=l9_221;
return l9_222;
}
else
{
float3 param_8=a;
float3 param_9=b;
float3 l9_223=param_8;
float l9_224=((0.29899999*l9_223.x)+(0.58700001*l9_223.y))+(0.114*l9_223.z);
float l9_225=l9_224;
float l9_226=1.0;
float l9_227=pow(l9_225,1.0/UserUniforms.correctedIntensity);
int l9_228;
if ((int(intensityTextureHasSwappedViews_tmp)!=0))
{
int l9_229=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_229=0;
}
else
{
l9_229=varStereoViewID;
}
int l9_230=l9_229;
l9_228=1-l9_230;
}
else
{
int l9_231=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_231=0;
}
else
{
l9_231=varStereoViewID;
}
int l9_232=l9_231;
l9_228=l9_232;
}
int l9_233=l9_228;
int l9_234=intensityTextureLayout_tmp;
int l9_235=l9_233;
float2 l9_236=float2(l9_227,0.5);
bool l9_237=(int(SC_USE_UV_TRANSFORM_intensityTexture_tmp)!=0);
float3x3 l9_238=UserUniforms.intensityTextureTransform;
int2 l9_239=int2(SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp,SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp);
bool l9_240=(int(SC_USE_UV_MIN_MAX_intensityTexture_tmp)!=0);
float4 l9_241=UserUniforms.intensityTextureUvMinMax;
bool l9_242=(int(SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp)!=0);
float4 l9_243=UserUniforms.intensityTextureBorderColor;
float l9_244=0.0;
bool l9_245=l9_242&&(!l9_240);
float l9_246=1.0;
float l9_247=l9_236.x;
int l9_248=l9_239.x;
if (l9_248==1)
{
l9_247=fract(l9_247);
}
else
{
if (l9_248==2)
{
float l9_249=fract(l9_247);
float l9_250=l9_247-l9_249;
float l9_251=step(0.25,fract(l9_250*0.5));
l9_247=mix(l9_249,1.0-l9_249,fast::clamp(l9_251,0.0,1.0));
}
}
float l9_252=l9_247;
l9_236.x=l9_252;
float l9_253=l9_236.y;
int l9_254=l9_239.y;
if (l9_254==1)
{
l9_253=fract(l9_253);
}
else
{
if (l9_254==2)
{
float l9_255=fract(l9_253);
float l9_256=l9_253-l9_255;
float l9_257=step(0.25,fract(l9_256*0.5));
l9_253=mix(l9_255,1.0-l9_255,fast::clamp(l9_257,0.0,1.0));
}
}
float l9_258=l9_253;
l9_236.y=l9_258;
if (l9_240)
{
bool l9_259=l9_242;
bool l9_260;
if (l9_259)
{
l9_260=l9_239.x==3;
}
else
{
l9_260=l9_259;
}
float l9_261=l9_236.x;
float l9_262=l9_241.x;
float l9_263=l9_241.z;
bool l9_264=l9_260;
float l9_265=l9_246;
float l9_266=fast::clamp(l9_261,l9_262,l9_263);
float l9_267=step(abs(l9_261-l9_266),9.9999997e-06);
l9_265*=(l9_267+((1.0-float(l9_264))*(1.0-l9_267)));
float l9_268=l9_266;
l9_246=l9_265;
l9_236.x=l9_268;
bool l9_269=l9_242;
bool l9_270;
if (l9_269)
{
l9_270=l9_239.y==3;
}
else
{
l9_270=l9_269;
}
float l9_271=l9_236.y;
float l9_272=l9_241.y;
float l9_273=l9_241.w;
bool l9_274=l9_270;
float l9_275=l9_246;
float l9_276=fast::clamp(l9_271,l9_272,l9_273);
float l9_277=step(abs(l9_271-l9_276),9.9999997e-06);
l9_275*=(l9_277+((1.0-float(l9_274))*(1.0-l9_277)));
float l9_278=l9_276;
l9_246=l9_275;
l9_236.y=l9_278;
}
float2 l9_279=l9_236;
bool l9_280=l9_237;
float3x3 l9_281=l9_238;
if (l9_280)
{
l9_279=float2((l9_281*float3(l9_279,1.0)).xy);
}
float2 l9_282=l9_279;
l9_236=l9_282;
float l9_283=l9_236.x;
int l9_284=l9_239.x;
bool l9_285=l9_245;
float l9_286=l9_246;
if ((l9_284==0)||(l9_284==3))
{
float l9_287=l9_283;
float l9_288=0.0;
float l9_289=1.0;
bool l9_290=l9_285;
float l9_291=l9_286;
float l9_292=fast::clamp(l9_287,l9_288,l9_289);
float l9_293=step(abs(l9_287-l9_292),9.9999997e-06);
l9_291*=(l9_293+((1.0-float(l9_290))*(1.0-l9_293)));
float l9_294=l9_292;
l9_286=l9_291;
l9_283=l9_294;
}
float l9_295=l9_283;
l9_246=l9_286;
l9_236.x=l9_295;
float l9_296=l9_236.y;
int l9_297=l9_239.y;
bool l9_298=l9_245;
float l9_299=l9_246;
if ((l9_297==0)||(l9_297==3))
{
float l9_300=l9_296;
float l9_301=0.0;
float l9_302=1.0;
bool l9_303=l9_298;
float l9_304=l9_299;
float l9_305=fast::clamp(l9_300,l9_301,l9_302);
float l9_306=step(abs(l9_300-l9_305),9.9999997e-06);
l9_304*=(l9_306+((1.0-float(l9_303))*(1.0-l9_306)));
float l9_307=l9_305;
l9_299=l9_304;
l9_296=l9_307;
}
float l9_308=l9_296;
l9_246=l9_299;
l9_236.y=l9_308;
float2 l9_309=l9_236;
int l9_310=l9_234;
int l9_311=l9_235;
float l9_312=l9_244;
float2 l9_313=l9_309;
int l9_314=l9_310;
int l9_315=l9_311;
float3 l9_316=float3(0.0);
if (l9_314==0)
{
l9_316=float3(l9_313,0.0);
}
else
{
if (l9_314==1)
{
l9_316=float3(l9_313.x,(l9_313.y*0.5)+(0.5-(float(l9_315)*0.5)),0.0);
}
else
{
l9_316=float3(l9_313,float(l9_315));
}
}
float3 l9_317=l9_316;
float3 l9_318=l9_317;
float4 l9_319=intensityTexture.sample(intensityTextureSmpSC,l9_318.xy,bias(l9_312));
float4 l9_320=l9_319;
if (l9_242)
{
l9_320=mix(l9_243,l9_320,float4(l9_246));
}
float4 l9_321=l9_320;
float3 l9_322=l9_321.xyz;
float3 l9_323=l9_322;
float l9_324=16.0;
float l9_325=((((l9_323.x*256.0)+l9_323.y)+(l9_323.z/256.0))/257.00391)*l9_324;
float l9_326=l9_325;
if (sc_SoftwareBlendMode_tmp==43)
{
l9_326=fast::max(l9_326,1.0);
}
if (sc_SoftwareBlendMode_tmp==44)
{
l9_326=fast::min(l9_326,1.0);
}
float l9_327=l9_225;
float3 l9_328=param_8;
float3 l9_329=param_9;
float l9_330=l9_226;
float l9_331=l9_326;
float3 l9_332=transformColor(l9_327,l9_328,l9_329,l9_330,l9_331);
return l9_332;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
float4 sc_OutputMotionVectorIfNeeded(thread const float4& finalColor,thread float4& varPosAndMotion,thread float4& varNormalAndMotion)
{
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float2 param=float2(varPosAndMotion.w,varNormalAndMotion.w);
float l9_0=(param.x*5.0)+0.5;
float l9_1=floor(l9_0*65535.0);
float l9_2=floor(l9_1*0.00390625);
float2 l9_3=float2(l9_2/255.0,(l9_1-(l9_2*256.0))/255.0);
float l9_4=(param.y*5.0)+0.5;
float l9_5=floor(l9_4*65535.0);
float l9_6=floor(l9_5*0.00390625);
float2 l9_7=float2(l9_6/255.0,(l9_5-(l9_6*256.0))/255.0);
float4 l9_8=float4(l9_3,l9_7);
return l9_8;
}
else
{
return finalColor;
}
}
fragment main_frag_out main_frag(main_frag_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],float4 gl_FragCoord [[position]])
{
main_frag_out out={};
if ((int(sc_DepthOnly_tmp)!=0))
{
return out;
}
if ((sc_StereoRenderingMode_tmp==1)&&(sc_StereoRendering_IsClipDistanceEnabled_tmp==0))
{
if (in.varClipDistance<0.0)
{
discard_fragment();
}
}
ssPreviewInfo PreviewInfo;
PreviewInfo.Color=in.PreviewVertexColor;
PreviewInfo.Saved=((in.PreviewVertexSaved*1.0)!=0.0) ? true : false;
float4 FinalColor=float4(1.0);
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 l9_0=gl_FragCoord;
int2 param=int2(l9_0.xy);
sc_RayTracingHitPayload rhp=sc_RayTracingEvaluateHitPayload(param,(*sc_set2.sc_DrawCallUBO),(*sc_set0.sc_RayTracingCasterVertexBuffer),(*sc_set0.sc_RayTracingCasterNonAnimatedVertexBuffer),(*sc_set2.sc_RTCasterUBO),(*sc_set0.sc_RayTracingCasterIndexBuffer),sc_set0.sc_RayTracingHitCasterIdAndBarycentric,sc_set0.sc_RayTracingHitCasterIdAndBarycentricSmpSC,sc_set0.sc_RayTracingRayDirection,sc_set0.sc_RayTracingRayDirectionSmpSC);
if (rhp.id.x!=((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.y&65535u))
{
return out;
}
Globals.BumpedNormal=float3(0.0);
Globals.ViewDirWS=rhp.viewDirWS;
Globals.PositionWS=rhp.positionWS;
Globals.VertexNormal_WorldSpace=rhp.normalWS;
Globals.Surface_UVCoord0=rhp.uv0;
}
else
{
Globals.BumpedNormal=float3(0.0);
Globals.ViewDirWS=normalize((*sc_set1.sc_CameraUBO).sc_Camera.position-in.varPosAndMotion.xyz);
Globals.PositionWS=in.varPosAndMotion.xyz;
Globals.VertexNormal_WorldSpace=normalize(in.varNormalAndMotion.xyz);
Globals.Surface_UVCoord0=in.varTex01.xy;
}
float4 Output_N150=float4(0.0);
float4 param_1=float4(1.0);
float4 param_2=float4(1.0,0.0,0.0,0.0);
ssGlobals param_4=Globals;
float4 param_3;
if ((int(backCapPBR_tmp)!=0))
{
float4 l9_1=float4(0.0);
float4 l9_2=float4(0.0);
float4 l9_3=float4(0.0);
float4 l9_4=float4(0.0);
float4 l9_5=(*sc_set0.UserUniforms).Port_Default_N146;
ssGlobals l9_6=param_4;
float4 l9_7;
if (DROPLIST_BACK_CAP_MODE_tmp==0)
{
float2 l9_8=float2(0.0);
l9_8=l9_6.Surface_UVCoord0;
float2 l9_9=float2(0.0);
float2 l9_10=(*sc_set0.UserUniforms).backCapTexScale;
l9_9=l9_10;
float2 l9_11=float2(0.0);
float2 l9_12=(*sc_set0.UserUniforms).backCapTexOffset;
l9_11=l9_12;
float2 l9_13=float2(0.0);
l9_13=(l9_8*l9_9)+l9_11;
float4 l9_14=float4(0.0);
int l9_15;
if ((int(backCapTexHasSwappedViews_tmp)!=0))
{
int l9_16=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_16=0;
}
else
{
l9_16=in.varStereoViewID;
}
int l9_17=l9_16;
l9_15=1-l9_17;
}
else
{
int l9_18=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_18=0;
}
else
{
l9_18=in.varStereoViewID;
}
int l9_19=l9_18;
l9_15=l9_19;
}
int l9_20=l9_15;
int l9_21=backCapTexLayout_tmp;
int l9_22=l9_20;
float2 l9_23=l9_13;
bool l9_24=(int(SC_USE_UV_TRANSFORM_backCapTex_tmp)!=0);
float3x3 l9_25=(*sc_set0.UserUniforms).backCapTexTransform;
int2 l9_26=int2(SC_SOFTWARE_WRAP_MODE_U_backCapTex_tmp,SC_SOFTWARE_WRAP_MODE_V_backCapTex_tmp);
bool l9_27=(int(SC_USE_UV_MIN_MAX_backCapTex_tmp)!=0);
float4 l9_28=(*sc_set0.UserUniforms).backCapTexUvMinMax;
bool l9_29=(int(SC_USE_CLAMP_TO_BORDER_backCapTex_tmp)!=0);
float4 l9_30=(*sc_set0.UserUniforms).backCapTexBorderColor;
float l9_31=0.0;
bool l9_32=l9_29&&(!l9_27);
float l9_33=1.0;
float l9_34=l9_23.x;
int l9_35=l9_26.x;
if (l9_35==1)
{
l9_34=fract(l9_34);
}
else
{
if (l9_35==2)
{
float l9_36=fract(l9_34);
float l9_37=l9_34-l9_36;
float l9_38=step(0.25,fract(l9_37*0.5));
l9_34=mix(l9_36,1.0-l9_36,fast::clamp(l9_38,0.0,1.0));
}
}
float l9_39=l9_34;
l9_23.x=l9_39;
float l9_40=l9_23.y;
int l9_41=l9_26.y;
if (l9_41==1)
{
l9_40=fract(l9_40);
}
else
{
if (l9_41==2)
{
float l9_42=fract(l9_40);
float l9_43=l9_40-l9_42;
float l9_44=step(0.25,fract(l9_43*0.5));
l9_40=mix(l9_42,1.0-l9_42,fast::clamp(l9_44,0.0,1.0));
}
}
float l9_45=l9_40;
l9_23.y=l9_45;
if (l9_27)
{
bool l9_46=l9_29;
bool l9_47;
if (l9_46)
{
l9_47=l9_26.x==3;
}
else
{
l9_47=l9_46;
}
float l9_48=l9_23.x;
float l9_49=l9_28.x;
float l9_50=l9_28.z;
bool l9_51=l9_47;
float l9_52=l9_33;
float l9_53=fast::clamp(l9_48,l9_49,l9_50);
float l9_54=step(abs(l9_48-l9_53),9.9999997e-06);
l9_52*=(l9_54+((1.0-float(l9_51))*(1.0-l9_54)));
float l9_55=l9_53;
l9_33=l9_52;
l9_23.x=l9_55;
bool l9_56=l9_29;
bool l9_57;
if (l9_56)
{
l9_57=l9_26.y==3;
}
else
{
l9_57=l9_56;
}
float l9_58=l9_23.y;
float l9_59=l9_28.y;
float l9_60=l9_28.w;
bool l9_61=l9_57;
float l9_62=l9_33;
float l9_63=fast::clamp(l9_58,l9_59,l9_60);
float l9_64=step(abs(l9_58-l9_63),9.9999997e-06);
l9_62*=(l9_64+((1.0-float(l9_61))*(1.0-l9_64)));
float l9_65=l9_63;
l9_33=l9_62;
l9_23.y=l9_65;
}
float2 l9_66=l9_23;
bool l9_67=l9_24;
float3x3 l9_68=l9_25;
if (l9_67)
{
l9_66=float2((l9_68*float3(l9_66,1.0)).xy);
}
float2 l9_69=l9_66;
l9_23=l9_69;
float l9_70=l9_23.x;
int l9_71=l9_26.x;
bool l9_72=l9_32;
float l9_73=l9_33;
if ((l9_71==0)||(l9_71==3))
{
float l9_74=l9_70;
float l9_75=0.0;
float l9_76=1.0;
bool l9_77=l9_72;
float l9_78=l9_73;
float l9_79=fast::clamp(l9_74,l9_75,l9_76);
float l9_80=step(abs(l9_74-l9_79),9.9999997e-06);
l9_78*=(l9_80+((1.0-float(l9_77))*(1.0-l9_80)));
float l9_81=l9_79;
l9_73=l9_78;
l9_70=l9_81;
}
float l9_82=l9_70;
l9_33=l9_73;
l9_23.x=l9_82;
float l9_83=l9_23.y;
int l9_84=l9_26.y;
bool l9_85=l9_32;
float l9_86=l9_33;
if ((l9_84==0)||(l9_84==3))
{
float l9_87=l9_83;
float l9_88=0.0;
float l9_89=1.0;
bool l9_90=l9_85;
float l9_91=l9_86;
float l9_92=fast::clamp(l9_87,l9_88,l9_89);
float l9_93=step(abs(l9_87-l9_92),9.9999997e-06);
l9_91*=(l9_93+((1.0-float(l9_90))*(1.0-l9_93)));
float l9_94=l9_92;
l9_86=l9_91;
l9_83=l9_94;
}
float l9_95=l9_83;
l9_33=l9_86;
l9_23.y=l9_95;
float2 l9_96=l9_23;
int l9_97=l9_21;
int l9_98=l9_22;
float l9_99=l9_31;
float2 l9_100=l9_96;
int l9_101=l9_97;
int l9_102=l9_98;
float3 l9_103=float3(0.0);
if (l9_101==0)
{
l9_103=float3(l9_100,0.0);
}
else
{
if (l9_101==1)
{
l9_103=float3(l9_100.x,(l9_100.y*0.5)+(0.5-(float(l9_102)*0.5)),0.0);
}
else
{
l9_103=float3(l9_100,float(l9_102));
}
}
float3 l9_104=l9_103;
float3 l9_105=l9_104;
float4 l9_106=sc_set0.backCapTex.sample(sc_set0.backCapTexSmpSC,l9_105.xy,bias(l9_99));
float4 l9_107=l9_106;
if (l9_29)
{
l9_107=mix(l9_30,l9_107,float4(l9_33));
}
float4 l9_108=l9_107;
l9_14=l9_108;
l9_2=l9_14;
l9_7=l9_2;
}
else
{
if (DROPLIST_BACK_CAP_MODE_tmp==1)
{
float4 l9_109=float4(0.0);
float4 l9_110=(*sc_set0.UserUniforms).backCapStartingColor;
l9_109=l9_110;
float4 l9_111=float4(0.0);
l9_111=l9_109;
float4 l9_112=float4(0.0);
float4 l9_113=(*sc_set0.UserUniforms).backCapEndingColor;
l9_112=l9_113;
float4 l9_114=float4(0.0);
l9_114=l9_112;
float2 l9_115=float2(0.0);
l9_115=l9_6.Surface_UVCoord0;
float2 l9_116=float2(0.0);
l9_116=(((l9_115-float2((*sc_set0.UserUniforms).Port_RangeMinA_N132))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N132-(*sc_set0.UserUniforms).Port_RangeMinA_N132)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N132-(*sc_set0.UserUniforms).Port_RangeMinB_N132))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N132);
float2 l9_117=float2(0.0);
l9_117=(*sc_set0.UserUniforms).Port_Import_N133;
float2 l9_118=float2(0.0);
l9_118=((l9_116-(*sc_set0.UserUniforms).Port_Center_N134)*l9_117)+(*sc_set0.UserUniforms).Port_Center_N134;
float2 l9_119=float2(0.0);
l9_119=(*sc_set0.UserUniforms).Port_Import_N135;
float2 l9_120=float2(0.0);
l9_120=l9_118-l9_119;
float l9_121=0.0;
float l9_122=(*sc_set0.UserUniforms).backCapGradientRamp;
l9_121=l9_122;
float l9_123=0.0;
l9_123=(((l9_121-(*sc_set0.UserUniforms).Port_RangeMinA_N164)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N164-(*sc_set0.UserUniforms).Port_RangeMinA_N164)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N164-(*sc_set0.UserUniforms).Port_RangeMinB_N164))+(*sc_set0.UserUniforms).Port_RangeMinB_N164;
float2 l9_124=float2(0.0);
l9_124=float2(0.0,float2(l9_123).y);
float2 l9_125=float2(0.0);
l9_125=l9_124;
float2 l9_126=float2(0.0);
l9_126=l9_125-l9_119;
float l9_127=0.0;
l9_127=dot(l9_120,l9_126);
float l9_128=0.0;
l9_128=dot(l9_126,l9_126);
float l9_129=0.0;
l9_129=l9_127/(l9_128+1.234e-06);
float l9_130=0.0;
l9_130=fast::clamp(l9_129+0.001,(*sc_set0.UserUniforms).Port_Input1_N142+0.001,(*sc_set0.UserUniforms).Port_Input2_N142+0.001)-0.001;
float l9_131=0.0;
l9_131=smoothstep((*sc_set0.UserUniforms).Port_Input0_N143,(*sc_set0.UserUniforms).Port_Input1_N143,l9_130);
float4 l9_132=float4(0.0);
l9_132=mix(l9_111,l9_114,float4(l9_131));
float4 l9_133=float4(0.0);
l9_133=l9_132;
l9_3=l9_133;
l9_7=l9_3;
}
else
{
if (DROPLIST_BACK_CAP_MODE_tmp==2)
{
float4 l9_134=float4(0.0);
float4 l9_135=(*sc_set0.UserUniforms).backCapStartingColor;
l9_134=l9_135;
l9_4=l9_134;
l9_7=l9_4;
}
else
{
l9_7=l9_5;
}
}
}
l9_1=l9_7;
float l9_136=0.0;
float l9_137=(*sc_set0.UserUniforms).backCapMetallic;
l9_136=l9_137;
float l9_138=0.0;
float l9_139=(*sc_set0.UserUniforms).backCapRoughness;
l9_138=l9_139;
float4 l9_140=float4(0.0);
float3 l9_141=l9_1.xyz;
float l9_142=(*sc_set0.UserUniforms).Port_Opacity_N149;
float3 l9_143=(*sc_set0.UserUniforms).Port_Emissive_N149;
float l9_144=l9_136;
float l9_145=l9_138;
float3 l9_146=(*sc_set0.UserUniforms).Port_AO_N149;
float3 l9_147=(*sc_set0.UserUniforms).Port_SpecularAO_N149;
ssGlobals l9_148=param_4;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_148.BumpedNormal=l9_148.VertexNormal_WorldSpace;
}
float l9_149=l9_142;
if (sc_BlendMode_tmp==8)
{
if (l9_149<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_150=gl_FragCoord;
float2 l9_151=floor(mod(l9_150.xy,float2(4.0)));
float l9_152=(mod(dot(l9_151,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_149<l9_152)
{
discard_fragment();
}
}
l9_141=fast::max(l9_141,float3(0.0));
float4 l9_153;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_153=float4(l9_141,l9_142);
}
else
{
l9_144=fast::clamp(l9_144,0.0,1.0);
l9_145=fast::clamp(l9_145,0.0,1.0);
float3 l9_154=l9_141;
float l9_155=l9_142;
float3 l9_156=l9_148.BumpedNormal;
float3 l9_157=l9_148.PositionWS;
float3 l9_158=l9_148.ViewDirWS;
float3 l9_159=l9_143;
float l9_160=l9_144;
float l9_161=l9_145;
float3 l9_162=l9_146;
float3 l9_163=l9_147;
l9_153=ngsCalculateLighting(l9_154,l9_155,l9_156,l9_157,l9_158,l9_159,l9_160,l9_161,l9_162,l9_163,in.varStereoViewID,sc_set0.sc_EnvmapDiffuse,sc_set0.sc_EnvmapDiffuseSmpSC,sc_set0.sc_EnvmapSpecular,sc_set0.sc_EnvmapSpecularSmpSC,sc_set0.sc_ScreenTexture,sc_set0.sc_ScreenTextureSmpSC,sc_set0.sc_RayTracingReflections,sc_set0.sc_RayTracingReflectionsSmpSC,sc_set0.sc_RayTracingGlobalIllumination,sc_set0.sc_RayTracingGlobalIlluminationSmpSC,sc_set0.sc_RayTracingShadows,sc_set0.sc_RayTracingShadowsSmpSC,gl_FragCoord,(*sc_set1.sc_CameraUBO),(*sc_set2.sc_DrawCallUBO),in.varShadowTex,sc_set0.sc_ShadowTexture,sc_set0.sc_ShadowTextureSmpSC,(*sc_set0.UserUniforms),sc_set0.sc_ShadowMapTexture,sc_set0.sc_ShadowMapTextureSmpSC,(*sc_set1.sc_LightingUBO),in.varPosAndMotion,in.varNormalAndMotion,out.sc_FragData0,sc_set0.sc_SSAOTexture,sc_set0.sc_SSAOTextureSmpSC,(*sc_set2.sc_RTCasterUBO),(*sc_set2.sc_RTReceiverUBO),sc_set0.sc_SpecularCubemap,sc_set0.sc_SpecularCubemapSmpSC);
}
l9_153=fast::max(l9_153,float4(0.0));
l9_140=l9_153;
param_1=l9_140;
param_3=param_1;
}
else
{
float4 l9_164=float4(0.0);
float4 l9_165=float4(0.0);
float4 l9_166=float4(0.0);
float4 l9_167=float4(0.0);
float4 l9_168=(*sc_set0.UserUniforms).Port_Default_N146;
ssGlobals l9_169=param_4;
float4 l9_170;
if (DROPLIST_BACK_CAP_MODE_tmp==0)
{
float2 l9_171=float2(0.0);
l9_171=l9_169.Surface_UVCoord0;
float2 l9_172=float2(0.0);
float2 l9_173=(*sc_set0.UserUniforms).backCapTexScale;
l9_172=l9_173;
float2 l9_174=float2(0.0);
float2 l9_175=(*sc_set0.UserUniforms).backCapTexOffset;
l9_174=l9_175;
float2 l9_176=float2(0.0);
l9_176=(l9_171*l9_172)+l9_174;
float4 l9_177=float4(0.0);
int l9_178;
if ((int(backCapTexHasSwappedViews_tmp)!=0))
{
int l9_179=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_179=0;
}
else
{
l9_179=in.varStereoViewID;
}
int l9_180=l9_179;
l9_178=1-l9_180;
}
else
{
int l9_181=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_181=0;
}
else
{
l9_181=in.varStereoViewID;
}
int l9_182=l9_181;
l9_178=l9_182;
}
int l9_183=l9_178;
int l9_184=backCapTexLayout_tmp;
int l9_185=l9_183;
float2 l9_186=l9_176;
bool l9_187=(int(SC_USE_UV_TRANSFORM_backCapTex_tmp)!=0);
float3x3 l9_188=(*sc_set0.UserUniforms).backCapTexTransform;
int2 l9_189=int2(SC_SOFTWARE_WRAP_MODE_U_backCapTex_tmp,SC_SOFTWARE_WRAP_MODE_V_backCapTex_tmp);
bool l9_190=(int(SC_USE_UV_MIN_MAX_backCapTex_tmp)!=0);
float4 l9_191=(*sc_set0.UserUniforms).backCapTexUvMinMax;
bool l9_192=(int(SC_USE_CLAMP_TO_BORDER_backCapTex_tmp)!=0);
float4 l9_193=(*sc_set0.UserUniforms).backCapTexBorderColor;
float l9_194=0.0;
bool l9_195=l9_192&&(!l9_190);
float l9_196=1.0;
float l9_197=l9_186.x;
int l9_198=l9_189.x;
if (l9_198==1)
{
l9_197=fract(l9_197);
}
else
{
if (l9_198==2)
{
float l9_199=fract(l9_197);
float l9_200=l9_197-l9_199;
float l9_201=step(0.25,fract(l9_200*0.5));
l9_197=mix(l9_199,1.0-l9_199,fast::clamp(l9_201,0.0,1.0));
}
}
float l9_202=l9_197;
l9_186.x=l9_202;
float l9_203=l9_186.y;
int l9_204=l9_189.y;
if (l9_204==1)
{
l9_203=fract(l9_203);
}
else
{
if (l9_204==2)
{
float l9_205=fract(l9_203);
float l9_206=l9_203-l9_205;
float l9_207=step(0.25,fract(l9_206*0.5));
l9_203=mix(l9_205,1.0-l9_205,fast::clamp(l9_207,0.0,1.0));
}
}
float l9_208=l9_203;
l9_186.y=l9_208;
if (l9_190)
{
bool l9_209=l9_192;
bool l9_210;
if (l9_209)
{
l9_210=l9_189.x==3;
}
else
{
l9_210=l9_209;
}
float l9_211=l9_186.x;
float l9_212=l9_191.x;
float l9_213=l9_191.z;
bool l9_214=l9_210;
float l9_215=l9_196;
float l9_216=fast::clamp(l9_211,l9_212,l9_213);
float l9_217=step(abs(l9_211-l9_216),9.9999997e-06);
l9_215*=(l9_217+((1.0-float(l9_214))*(1.0-l9_217)));
float l9_218=l9_216;
l9_196=l9_215;
l9_186.x=l9_218;
bool l9_219=l9_192;
bool l9_220;
if (l9_219)
{
l9_220=l9_189.y==3;
}
else
{
l9_220=l9_219;
}
float l9_221=l9_186.y;
float l9_222=l9_191.y;
float l9_223=l9_191.w;
bool l9_224=l9_220;
float l9_225=l9_196;
float l9_226=fast::clamp(l9_221,l9_222,l9_223);
float l9_227=step(abs(l9_221-l9_226),9.9999997e-06);
l9_225*=(l9_227+((1.0-float(l9_224))*(1.0-l9_227)));
float l9_228=l9_226;
l9_196=l9_225;
l9_186.y=l9_228;
}
float2 l9_229=l9_186;
bool l9_230=l9_187;
float3x3 l9_231=l9_188;
if (l9_230)
{
l9_229=float2((l9_231*float3(l9_229,1.0)).xy);
}
float2 l9_232=l9_229;
l9_186=l9_232;
float l9_233=l9_186.x;
int l9_234=l9_189.x;
bool l9_235=l9_195;
float l9_236=l9_196;
if ((l9_234==0)||(l9_234==3))
{
float l9_237=l9_233;
float l9_238=0.0;
float l9_239=1.0;
bool l9_240=l9_235;
float l9_241=l9_236;
float l9_242=fast::clamp(l9_237,l9_238,l9_239);
float l9_243=step(abs(l9_237-l9_242),9.9999997e-06);
l9_241*=(l9_243+((1.0-float(l9_240))*(1.0-l9_243)));
float l9_244=l9_242;
l9_236=l9_241;
l9_233=l9_244;
}
float l9_245=l9_233;
l9_196=l9_236;
l9_186.x=l9_245;
float l9_246=l9_186.y;
int l9_247=l9_189.y;
bool l9_248=l9_195;
float l9_249=l9_196;
if ((l9_247==0)||(l9_247==3))
{
float l9_250=l9_246;
float l9_251=0.0;
float l9_252=1.0;
bool l9_253=l9_248;
float l9_254=l9_249;
float l9_255=fast::clamp(l9_250,l9_251,l9_252);
float l9_256=step(abs(l9_250-l9_255),9.9999997e-06);
l9_254*=(l9_256+((1.0-float(l9_253))*(1.0-l9_256)));
float l9_257=l9_255;
l9_249=l9_254;
l9_246=l9_257;
}
float l9_258=l9_246;
l9_196=l9_249;
l9_186.y=l9_258;
float2 l9_259=l9_186;
int l9_260=l9_184;
int l9_261=l9_185;
float l9_262=l9_194;
float2 l9_263=l9_259;
int l9_264=l9_260;
int l9_265=l9_261;
float3 l9_266=float3(0.0);
if (l9_264==0)
{
l9_266=float3(l9_263,0.0);
}
else
{
if (l9_264==1)
{
l9_266=float3(l9_263.x,(l9_263.y*0.5)+(0.5-(float(l9_265)*0.5)),0.0);
}
else
{
l9_266=float3(l9_263,float(l9_265));
}
}
float3 l9_267=l9_266;
float3 l9_268=l9_267;
float4 l9_269=sc_set0.backCapTex.sample(sc_set0.backCapTexSmpSC,l9_268.xy,bias(l9_262));
float4 l9_270=l9_269;
if (l9_192)
{
l9_270=mix(l9_193,l9_270,float4(l9_196));
}
float4 l9_271=l9_270;
l9_177=l9_271;
l9_165=l9_177;
l9_170=l9_165;
}
else
{
if (DROPLIST_BACK_CAP_MODE_tmp==1)
{
float4 l9_272=float4(0.0);
float4 l9_273=(*sc_set0.UserUniforms).backCapStartingColor;
l9_272=l9_273;
float4 l9_274=float4(0.0);
l9_274=l9_272;
float4 l9_275=float4(0.0);
float4 l9_276=(*sc_set0.UserUniforms).backCapEndingColor;
l9_275=l9_276;
float4 l9_277=float4(0.0);
l9_277=l9_275;
float2 l9_278=float2(0.0);
l9_278=l9_169.Surface_UVCoord0;
float2 l9_279=float2(0.0);
l9_279=(((l9_278-float2((*sc_set0.UserUniforms).Port_RangeMinA_N132))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N132-(*sc_set0.UserUniforms).Port_RangeMinA_N132)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N132-(*sc_set0.UserUniforms).Port_RangeMinB_N132))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N132);
float2 l9_280=float2(0.0);
l9_280=(*sc_set0.UserUniforms).Port_Import_N133;
float2 l9_281=float2(0.0);
l9_281=((l9_279-(*sc_set0.UserUniforms).Port_Center_N134)*l9_280)+(*sc_set0.UserUniforms).Port_Center_N134;
float2 l9_282=float2(0.0);
l9_282=(*sc_set0.UserUniforms).Port_Import_N135;
float2 l9_283=float2(0.0);
l9_283=l9_281-l9_282;
float l9_284=0.0;
float l9_285=(*sc_set0.UserUniforms).backCapGradientRamp;
l9_284=l9_285;
float l9_286=0.0;
l9_286=(((l9_284-(*sc_set0.UserUniforms).Port_RangeMinA_N164)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N164-(*sc_set0.UserUniforms).Port_RangeMinA_N164)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N164-(*sc_set0.UserUniforms).Port_RangeMinB_N164))+(*sc_set0.UserUniforms).Port_RangeMinB_N164;
float2 l9_287=float2(0.0);
l9_287=float2(0.0,float2(l9_286).y);
float2 l9_288=float2(0.0);
l9_288=l9_287;
float2 l9_289=float2(0.0);
l9_289=l9_288-l9_282;
float l9_290=0.0;
l9_290=dot(l9_283,l9_289);
float l9_291=0.0;
l9_291=dot(l9_289,l9_289);
float l9_292=0.0;
l9_292=l9_290/(l9_291+1.234e-06);
float l9_293=0.0;
l9_293=fast::clamp(l9_292+0.001,(*sc_set0.UserUniforms).Port_Input1_N142+0.001,(*sc_set0.UserUniforms).Port_Input2_N142+0.001)-0.001;
float l9_294=0.0;
l9_294=smoothstep((*sc_set0.UserUniforms).Port_Input0_N143,(*sc_set0.UserUniforms).Port_Input1_N143,l9_293);
float4 l9_295=float4(0.0);
l9_295=mix(l9_274,l9_277,float4(l9_294));
float4 l9_296=float4(0.0);
l9_296=l9_295;
l9_166=l9_296;
l9_170=l9_166;
}
else
{
if (DROPLIST_BACK_CAP_MODE_tmp==2)
{
float4 l9_297=float4(0.0);
float4 l9_298=(*sc_set0.UserUniforms).backCapStartingColor;
l9_297=l9_298;
l9_167=l9_297;
l9_170=l9_167;
}
else
{
l9_170=l9_168;
}
}
}
l9_164=l9_170;
param_2=l9_164;
param_3=param_2;
}
Output_N150=param_3;
float4 Output_N120=float4(0.0);
float4 param_5=float4(1.0);
float4 param_6=float4(1.0,0.0,0.0,0.0);
ssGlobals param_8=Globals;
float4 param_7;
if ((int(frontCapPBR_tmp)!=0))
{
float4 l9_299=float4(0.0);
float4 l9_300=float4(0.0);
float4 l9_301=float4(0.0);
float4 l9_302=float4(0.0);
float4 l9_303=(*sc_set0.UserUniforms).Port_Default_N010;
ssGlobals l9_304=param_8;
float4 l9_305;
if (DROPLIST_FRONT_CAP_MODE_tmp==0)
{
float2 l9_306=float2(0.0);
l9_306=l9_304.Surface_UVCoord0;
float2 l9_307=float2(0.0);
float2 l9_308=(*sc_set0.UserUniforms).frontCapTexScale;
l9_307=l9_308;
float2 l9_309=float2(0.0);
float2 l9_310=(*sc_set0.UserUniforms).frontCapTexOffset;
l9_309=l9_310;
float2 l9_311=float2(0.0);
l9_311=(l9_306*l9_307)+l9_309;
float4 l9_312=float4(0.0);
int l9_313;
if ((int(frontCapTexHasSwappedViews_tmp)!=0))
{
int l9_314=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_314=0;
}
else
{
l9_314=in.varStereoViewID;
}
int l9_315=l9_314;
l9_313=1-l9_315;
}
else
{
int l9_316=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_316=0;
}
else
{
l9_316=in.varStereoViewID;
}
int l9_317=l9_316;
l9_313=l9_317;
}
int l9_318=l9_313;
int l9_319=frontCapTexLayout_tmp;
int l9_320=l9_318;
float2 l9_321=l9_311;
bool l9_322=(int(SC_USE_UV_TRANSFORM_frontCapTex_tmp)!=0);
float3x3 l9_323=(*sc_set0.UserUniforms).frontCapTexTransform;
int2 l9_324=int2(SC_SOFTWARE_WRAP_MODE_U_frontCapTex_tmp,SC_SOFTWARE_WRAP_MODE_V_frontCapTex_tmp);
bool l9_325=(int(SC_USE_UV_MIN_MAX_frontCapTex_tmp)!=0);
float4 l9_326=(*sc_set0.UserUniforms).frontCapTexUvMinMax;
bool l9_327=(int(SC_USE_CLAMP_TO_BORDER_frontCapTex_tmp)!=0);
float4 l9_328=(*sc_set0.UserUniforms).frontCapTexBorderColor;
float l9_329=0.0;
bool l9_330=l9_327&&(!l9_325);
float l9_331=1.0;
float l9_332=l9_321.x;
int l9_333=l9_324.x;
if (l9_333==1)
{
l9_332=fract(l9_332);
}
else
{
if (l9_333==2)
{
float l9_334=fract(l9_332);
float l9_335=l9_332-l9_334;
float l9_336=step(0.25,fract(l9_335*0.5));
l9_332=mix(l9_334,1.0-l9_334,fast::clamp(l9_336,0.0,1.0));
}
}
float l9_337=l9_332;
l9_321.x=l9_337;
float l9_338=l9_321.y;
int l9_339=l9_324.y;
if (l9_339==1)
{
l9_338=fract(l9_338);
}
else
{
if (l9_339==2)
{
float l9_340=fract(l9_338);
float l9_341=l9_338-l9_340;
float l9_342=step(0.25,fract(l9_341*0.5));
l9_338=mix(l9_340,1.0-l9_340,fast::clamp(l9_342,0.0,1.0));
}
}
float l9_343=l9_338;
l9_321.y=l9_343;
if (l9_325)
{
bool l9_344=l9_327;
bool l9_345;
if (l9_344)
{
l9_345=l9_324.x==3;
}
else
{
l9_345=l9_344;
}
float l9_346=l9_321.x;
float l9_347=l9_326.x;
float l9_348=l9_326.z;
bool l9_349=l9_345;
float l9_350=l9_331;
float l9_351=fast::clamp(l9_346,l9_347,l9_348);
float l9_352=step(abs(l9_346-l9_351),9.9999997e-06);
l9_350*=(l9_352+((1.0-float(l9_349))*(1.0-l9_352)));
float l9_353=l9_351;
l9_331=l9_350;
l9_321.x=l9_353;
bool l9_354=l9_327;
bool l9_355;
if (l9_354)
{
l9_355=l9_324.y==3;
}
else
{
l9_355=l9_354;
}
float l9_356=l9_321.y;
float l9_357=l9_326.y;
float l9_358=l9_326.w;
bool l9_359=l9_355;
float l9_360=l9_331;
float l9_361=fast::clamp(l9_356,l9_357,l9_358);
float l9_362=step(abs(l9_356-l9_361),9.9999997e-06);
l9_360*=(l9_362+((1.0-float(l9_359))*(1.0-l9_362)));
float l9_363=l9_361;
l9_331=l9_360;
l9_321.y=l9_363;
}
float2 l9_364=l9_321;
bool l9_365=l9_322;
float3x3 l9_366=l9_323;
if (l9_365)
{
l9_364=float2((l9_366*float3(l9_364,1.0)).xy);
}
float2 l9_367=l9_364;
l9_321=l9_367;
float l9_368=l9_321.x;
int l9_369=l9_324.x;
bool l9_370=l9_330;
float l9_371=l9_331;
if ((l9_369==0)||(l9_369==3))
{
float l9_372=l9_368;
float l9_373=0.0;
float l9_374=1.0;
bool l9_375=l9_370;
float l9_376=l9_371;
float l9_377=fast::clamp(l9_372,l9_373,l9_374);
float l9_378=step(abs(l9_372-l9_377),9.9999997e-06);
l9_376*=(l9_378+((1.0-float(l9_375))*(1.0-l9_378)));
float l9_379=l9_377;
l9_371=l9_376;
l9_368=l9_379;
}
float l9_380=l9_368;
l9_331=l9_371;
l9_321.x=l9_380;
float l9_381=l9_321.y;
int l9_382=l9_324.y;
bool l9_383=l9_330;
float l9_384=l9_331;
if ((l9_382==0)||(l9_382==3))
{
float l9_385=l9_381;
float l9_386=0.0;
float l9_387=1.0;
bool l9_388=l9_383;
float l9_389=l9_384;
float l9_390=fast::clamp(l9_385,l9_386,l9_387);
float l9_391=step(abs(l9_385-l9_390),9.9999997e-06);
l9_389*=(l9_391+((1.0-float(l9_388))*(1.0-l9_391)));
float l9_392=l9_390;
l9_384=l9_389;
l9_381=l9_392;
}
float l9_393=l9_381;
l9_331=l9_384;
l9_321.y=l9_393;
float2 l9_394=l9_321;
int l9_395=l9_319;
int l9_396=l9_320;
float l9_397=l9_329;
float2 l9_398=l9_394;
int l9_399=l9_395;
int l9_400=l9_396;
float3 l9_401=float3(0.0);
if (l9_399==0)
{
l9_401=float3(l9_398,0.0);
}
else
{
if (l9_399==1)
{
l9_401=float3(l9_398.x,(l9_398.y*0.5)+(0.5-(float(l9_400)*0.5)),0.0);
}
else
{
l9_401=float3(l9_398,float(l9_400));
}
}
float3 l9_402=l9_401;
float3 l9_403=l9_402;
float4 l9_404=sc_set0.frontCapTex.sample(sc_set0.frontCapTexSmpSC,l9_403.xy,bias(l9_397));
float4 l9_405=l9_404;
if (l9_327)
{
l9_405=mix(l9_328,l9_405,float4(l9_331));
}
float4 l9_406=l9_405;
l9_312=l9_406;
l9_300=l9_312;
l9_305=l9_300;
}
else
{
if (DROPLIST_FRONT_CAP_MODE_tmp==1)
{
float4 l9_407=float4(0.0);
float4 l9_408=(*sc_set0.UserUniforms).frontCapStartingColor;
l9_407=l9_408;
float4 l9_409=float4(0.0);
l9_409=l9_407;
float4 l9_410=float4(0.0);
float4 l9_411=(*sc_set0.UserUniforms).frontCapEndingColor;
l9_410=l9_411;
float4 l9_412=float4(0.0);
l9_412=l9_410;
float2 l9_413=float2(0.0);
l9_413=l9_304.Surface_UVCoord0;
float2 l9_414=float2(0.0);
l9_414=(((l9_413-float2((*sc_set0.UserUniforms).Port_RangeMinA_N101))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N101-(*sc_set0.UserUniforms).Port_RangeMinA_N101)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N101-(*sc_set0.UserUniforms).Port_RangeMinB_N101))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N101);
float2 l9_415=float2(0.0);
l9_415=(*sc_set0.UserUniforms).Port_Import_N102;
float2 l9_416=float2(0.0);
l9_416=((l9_414-(*sc_set0.UserUniforms).Port_Center_N103)*l9_415)+(*sc_set0.UserUniforms).Port_Center_N103;
float2 l9_417=float2(0.0);
l9_417=(*sc_set0.UserUniforms).Port_Import_N104;
float2 l9_418=float2(0.0);
l9_418=l9_416-l9_417;
float l9_419=0.0;
float l9_420=(*sc_set0.UserUniforms).frontCapGradientRamp;
l9_419=l9_420;
float l9_421=0.0;
l9_421=(((l9_419-(*sc_set0.UserUniforms).Port_RangeMinA_N160)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N160-(*sc_set0.UserUniforms).Port_RangeMinA_N160)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N160-(*sc_set0.UserUniforms).Port_RangeMinB_N160))+(*sc_set0.UserUniforms).Port_RangeMinB_N160;
float2 l9_422=float2(0.0);
l9_422=float2(0.0,float2(l9_421).y);
float2 l9_423=float2(0.0);
l9_423=l9_422;
float2 l9_424=float2(0.0);
l9_424=l9_423-l9_417;
float l9_425=0.0;
l9_425=dot(l9_418,l9_424);
float l9_426=0.0;
l9_426=dot(l9_424,l9_424);
float l9_427=0.0;
l9_427=l9_425/(l9_426+1.234e-06);
float l9_428=0.0;
l9_428=fast::clamp(l9_427+0.001,(*sc_set0.UserUniforms).Port_Input1_N111+0.001,(*sc_set0.UserUniforms).Port_Input2_N111+0.001)-0.001;
float l9_429=0.0;
l9_429=smoothstep((*sc_set0.UserUniforms).Port_Input0_N112,(*sc_set0.UserUniforms).Port_Input1_N112,l9_428);
float4 l9_430=float4(0.0);
l9_430=mix(l9_409,l9_412,float4(l9_429));
float4 l9_431=float4(0.0);
l9_431=l9_430;
l9_301=l9_431;
l9_305=l9_301;
}
else
{
if (DROPLIST_FRONT_CAP_MODE_tmp==2)
{
float4 l9_432=float4(0.0);
float4 l9_433=(*sc_set0.UserUniforms).frontCapStartingColor;
l9_432=l9_433;
l9_302=l9_432;
l9_305=l9_302;
}
else
{
l9_305=l9_303;
}
}
}
l9_299=l9_305;
float l9_434=0.0;
float l9_435=(*sc_set0.UserUniforms).frontCapMetallic;
l9_434=l9_435;
float l9_436=0.0;
float l9_437=(*sc_set0.UserUniforms).frontCapRoughness;
l9_436=l9_437;
float4 l9_438=float4(0.0);
float3 l9_439=l9_299.xyz;
float l9_440=(*sc_set0.UserUniforms).Port_Opacity_N118;
float3 l9_441=(*sc_set0.UserUniforms).Port_Emissive_N118;
float l9_442=l9_434;
float l9_443=l9_436;
float3 l9_444=(*sc_set0.UserUniforms).Port_AO_N118;
float3 l9_445=(*sc_set0.UserUniforms).Port_SpecularAO_N118;
ssGlobals l9_446=param_8;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_446.BumpedNormal=l9_446.VertexNormal_WorldSpace;
}
float l9_447=l9_440;
if (sc_BlendMode_tmp==8)
{
if (l9_447<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_448=gl_FragCoord;
float2 l9_449=floor(mod(l9_448.xy,float2(4.0)));
float l9_450=(mod(dot(l9_449,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_447<l9_450)
{
discard_fragment();
}
}
l9_439=fast::max(l9_439,float3(0.0));
float4 l9_451;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_451=float4(l9_439,l9_440);
}
else
{
l9_442=fast::clamp(l9_442,0.0,1.0);
l9_443=fast::clamp(l9_443,0.0,1.0);
float3 l9_452=l9_439;
float l9_453=l9_440;
float3 l9_454=l9_446.BumpedNormal;
float3 l9_455=l9_446.PositionWS;
float3 l9_456=l9_446.ViewDirWS;
float3 l9_457=l9_441;
float l9_458=l9_442;
float l9_459=l9_443;
float3 l9_460=l9_444;
float3 l9_461=l9_445;
l9_451=ngsCalculateLighting(l9_452,l9_453,l9_454,l9_455,l9_456,l9_457,l9_458,l9_459,l9_460,l9_461,in.varStereoViewID,sc_set0.sc_EnvmapDiffuse,sc_set0.sc_EnvmapDiffuseSmpSC,sc_set0.sc_EnvmapSpecular,sc_set0.sc_EnvmapSpecularSmpSC,sc_set0.sc_ScreenTexture,sc_set0.sc_ScreenTextureSmpSC,sc_set0.sc_RayTracingReflections,sc_set0.sc_RayTracingReflectionsSmpSC,sc_set0.sc_RayTracingGlobalIllumination,sc_set0.sc_RayTracingGlobalIlluminationSmpSC,sc_set0.sc_RayTracingShadows,sc_set0.sc_RayTracingShadowsSmpSC,gl_FragCoord,(*sc_set1.sc_CameraUBO),(*sc_set2.sc_DrawCallUBO),in.varShadowTex,sc_set0.sc_ShadowTexture,sc_set0.sc_ShadowTextureSmpSC,(*sc_set0.UserUniforms),sc_set0.sc_ShadowMapTexture,sc_set0.sc_ShadowMapTextureSmpSC,(*sc_set1.sc_LightingUBO),in.varPosAndMotion,in.varNormalAndMotion,out.sc_FragData0,sc_set0.sc_SSAOTexture,sc_set0.sc_SSAOTextureSmpSC,(*sc_set2.sc_RTCasterUBO),(*sc_set2.sc_RTReceiverUBO),sc_set0.sc_SpecularCubemap,sc_set0.sc_SpecularCubemapSmpSC);
}
l9_451=fast::max(l9_451,float4(0.0));
l9_438=l9_451;
param_5=l9_438;
param_7=param_5;
}
else
{
float4 l9_462=float4(0.0);
float4 l9_463=float4(0.0);
float4 l9_464=float4(0.0);
float4 l9_465=float4(0.0);
float4 l9_466=(*sc_set0.UserUniforms).Port_Default_N010;
ssGlobals l9_467=param_8;
float4 l9_468;
if (DROPLIST_FRONT_CAP_MODE_tmp==0)
{
float2 l9_469=float2(0.0);
l9_469=l9_467.Surface_UVCoord0;
float2 l9_470=float2(0.0);
float2 l9_471=(*sc_set0.UserUniforms).frontCapTexScale;
l9_470=l9_471;
float2 l9_472=float2(0.0);
float2 l9_473=(*sc_set0.UserUniforms).frontCapTexOffset;
l9_472=l9_473;
float2 l9_474=float2(0.0);
l9_474=(l9_469*l9_470)+l9_472;
float4 l9_475=float4(0.0);
int l9_476;
if ((int(frontCapTexHasSwappedViews_tmp)!=0))
{
int l9_477=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_477=0;
}
else
{
l9_477=in.varStereoViewID;
}
int l9_478=l9_477;
l9_476=1-l9_478;
}
else
{
int l9_479=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_479=0;
}
else
{
l9_479=in.varStereoViewID;
}
int l9_480=l9_479;
l9_476=l9_480;
}
int l9_481=l9_476;
int l9_482=frontCapTexLayout_tmp;
int l9_483=l9_481;
float2 l9_484=l9_474;
bool l9_485=(int(SC_USE_UV_TRANSFORM_frontCapTex_tmp)!=0);
float3x3 l9_486=(*sc_set0.UserUniforms).frontCapTexTransform;
int2 l9_487=int2(SC_SOFTWARE_WRAP_MODE_U_frontCapTex_tmp,SC_SOFTWARE_WRAP_MODE_V_frontCapTex_tmp);
bool l9_488=(int(SC_USE_UV_MIN_MAX_frontCapTex_tmp)!=0);
float4 l9_489=(*sc_set0.UserUniforms).frontCapTexUvMinMax;
bool l9_490=(int(SC_USE_CLAMP_TO_BORDER_frontCapTex_tmp)!=0);
float4 l9_491=(*sc_set0.UserUniforms).frontCapTexBorderColor;
float l9_492=0.0;
bool l9_493=l9_490&&(!l9_488);
float l9_494=1.0;
float l9_495=l9_484.x;
int l9_496=l9_487.x;
if (l9_496==1)
{
l9_495=fract(l9_495);
}
else
{
if (l9_496==2)
{
float l9_497=fract(l9_495);
float l9_498=l9_495-l9_497;
float l9_499=step(0.25,fract(l9_498*0.5));
l9_495=mix(l9_497,1.0-l9_497,fast::clamp(l9_499,0.0,1.0));
}
}
float l9_500=l9_495;
l9_484.x=l9_500;
float l9_501=l9_484.y;
int l9_502=l9_487.y;
if (l9_502==1)
{
l9_501=fract(l9_501);
}
else
{
if (l9_502==2)
{
float l9_503=fract(l9_501);
float l9_504=l9_501-l9_503;
float l9_505=step(0.25,fract(l9_504*0.5));
l9_501=mix(l9_503,1.0-l9_503,fast::clamp(l9_505,0.0,1.0));
}
}
float l9_506=l9_501;
l9_484.y=l9_506;
if (l9_488)
{
bool l9_507=l9_490;
bool l9_508;
if (l9_507)
{
l9_508=l9_487.x==3;
}
else
{
l9_508=l9_507;
}
float l9_509=l9_484.x;
float l9_510=l9_489.x;
float l9_511=l9_489.z;
bool l9_512=l9_508;
float l9_513=l9_494;
float l9_514=fast::clamp(l9_509,l9_510,l9_511);
float l9_515=step(abs(l9_509-l9_514),9.9999997e-06);
l9_513*=(l9_515+((1.0-float(l9_512))*(1.0-l9_515)));
float l9_516=l9_514;
l9_494=l9_513;
l9_484.x=l9_516;
bool l9_517=l9_490;
bool l9_518;
if (l9_517)
{
l9_518=l9_487.y==3;
}
else
{
l9_518=l9_517;
}
float l9_519=l9_484.y;
float l9_520=l9_489.y;
float l9_521=l9_489.w;
bool l9_522=l9_518;
float l9_523=l9_494;
float l9_524=fast::clamp(l9_519,l9_520,l9_521);
float l9_525=step(abs(l9_519-l9_524),9.9999997e-06);
l9_523*=(l9_525+((1.0-float(l9_522))*(1.0-l9_525)));
float l9_526=l9_524;
l9_494=l9_523;
l9_484.y=l9_526;
}
float2 l9_527=l9_484;
bool l9_528=l9_485;
float3x3 l9_529=l9_486;
if (l9_528)
{
l9_527=float2((l9_529*float3(l9_527,1.0)).xy);
}
float2 l9_530=l9_527;
l9_484=l9_530;
float l9_531=l9_484.x;
int l9_532=l9_487.x;
bool l9_533=l9_493;
float l9_534=l9_494;
if ((l9_532==0)||(l9_532==3))
{
float l9_535=l9_531;
float l9_536=0.0;
float l9_537=1.0;
bool l9_538=l9_533;
float l9_539=l9_534;
float l9_540=fast::clamp(l9_535,l9_536,l9_537);
float l9_541=step(abs(l9_535-l9_540),9.9999997e-06);
l9_539*=(l9_541+((1.0-float(l9_538))*(1.0-l9_541)));
float l9_542=l9_540;
l9_534=l9_539;
l9_531=l9_542;
}
float l9_543=l9_531;
l9_494=l9_534;
l9_484.x=l9_543;
float l9_544=l9_484.y;
int l9_545=l9_487.y;
bool l9_546=l9_493;
float l9_547=l9_494;
if ((l9_545==0)||(l9_545==3))
{
float l9_548=l9_544;
float l9_549=0.0;
float l9_550=1.0;
bool l9_551=l9_546;
float l9_552=l9_547;
float l9_553=fast::clamp(l9_548,l9_549,l9_550);
float l9_554=step(abs(l9_548-l9_553),9.9999997e-06);
l9_552*=(l9_554+((1.0-float(l9_551))*(1.0-l9_554)));
float l9_555=l9_553;
l9_547=l9_552;
l9_544=l9_555;
}
float l9_556=l9_544;
l9_494=l9_547;
l9_484.y=l9_556;
float2 l9_557=l9_484;
int l9_558=l9_482;
int l9_559=l9_483;
float l9_560=l9_492;
float2 l9_561=l9_557;
int l9_562=l9_558;
int l9_563=l9_559;
float3 l9_564=float3(0.0);
if (l9_562==0)
{
l9_564=float3(l9_561,0.0);
}
else
{
if (l9_562==1)
{
l9_564=float3(l9_561.x,(l9_561.y*0.5)+(0.5-(float(l9_563)*0.5)),0.0);
}
else
{
l9_564=float3(l9_561,float(l9_563));
}
}
float3 l9_565=l9_564;
float3 l9_566=l9_565;
float4 l9_567=sc_set0.frontCapTex.sample(sc_set0.frontCapTexSmpSC,l9_566.xy,bias(l9_560));
float4 l9_568=l9_567;
if (l9_490)
{
l9_568=mix(l9_491,l9_568,float4(l9_494));
}
float4 l9_569=l9_568;
l9_475=l9_569;
l9_463=l9_475;
l9_468=l9_463;
}
else
{
if (DROPLIST_FRONT_CAP_MODE_tmp==1)
{
float4 l9_570=float4(0.0);
float4 l9_571=(*sc_set0.UserUniforms).frontCapStartingColor;
l9_570=l9_571;
float4 l9_572=float4(0.0);
l9_572=l9_570;
float4 l9_573=float4(0.0);
float4 l9_574=(*sc_set0.UserUniforms).frontCapEndingColor;
l9_573=l9_574;
float4 l9_575=float4(0.0);
l9_575=l9_573;
float2 l9_576=float2(0.0);
l9_576=l9_467.Surface_UVCoord0;
float2 l9_577=float2(0.0);
l9_577=(((l9_576-float2((*sc_set0.UserUniforms).Port_RangeMinA_N101))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N101-(*sc_set0.UserUniforms).Port_RangeMinA_N101)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N101-(*sc_set0.UserUniforms).Port_RangeMinB_N101))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N101);
float2 l9_578=float2(0.0);
l9_578=(*sc_set0.UserUniforms).Port_Import_N102;
float2 l9_579=float2(0.0);
l9_579=((l9_577-(*sc_set0.UserUniforms).Port_Center_N103)*l9_578)+(*sc_set0.UserUniforms).Port_Center_N103;
float2 l9_580=float2(0.0);
l9_580=(*sc_set0.UserUniforms).Port_Import_N104;
float2 l9_581=float2(0.0);
l9_581=l9_579-l9_580;
float l9_582=0.0;
float l9_583=(*sc_set0.UserUniforms).frontCapGradientRamp;
l9_582=l9_583;
float l9_584=0.0;
l9_584=(((l9_582-(*sc_set0.UserUniforms).Port_RangeMinA_N160)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N160-(*sc_set0.UserUniforms).Port_RangeMinA_N160)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N160-(*sc_set0.UserUniforms).Port_RangeMinB_N160))+(*sc_set0.UserUniforms).Port_RangeMinB_N160;
float2 l9_585=float2(0.0);
l9_585=float2(0.0,float2(l9_584).y);
float2 l9_586=float2(0.0);
l9_586=l9_585;
float2 l9_587=float2(0.0);
l9_587=l9_586-l9_580;
float l9_588=0.0;
l9_588=dot(l9_581,l9_587);
float l9_589=0.0;
l9_589=dot(l9_587,l9_587);
float l9_590=0.0;
l9_590=l9_588/(l9_589+1.234e-06);
float l9_591=0.0;
l9_591=fast::clamp(l9_590+0.001,(*sc_set0.UserUniforms).Port_Input1_N111+0.001,(*sc_set0.UserUniforms).Port_Input2_N111+0.001)-0.001;
float l9_592=0.0;
l9_592=smoothstep((*sc_set0.UserUniforms).Port_Input0_N112,(*sc_set0.UserUniforms).Port_Input1_N112,l9_591);
float4 l9_593=float4(0.0);
l9_593=mix(l9_572,l9_575,float4(l9_592));
float4 l9_594=float4(0.0);
l9_594=l9_593;
l9_464=l9_594;
l9_468=l9_464;
}
else
{
if (DROPLIST_FRONT_CAP_MODE_tmp==2)
{
float4 l9_595=float4(0.0);
float4 l9_596=(*sc_set0.UserUniforms).frontCapStartingColor;
l9_595=l9_596;
l9_465=l9_595;
l9_468=l9_465;
}
else
{
l9_468=l9_466;
}
}
}
l9_462=l9_468;
param_6=l9_462;
param_7=param_6;
}
Output_N120=param_7;
float2 UVCoord_N52=float2(0.0);
UVCoord_N52=Globals.Surface_UVCoord0;
float Output_N53=0.0;
Output_N53=UVCoord_N52.x;
float Output_N54=0.0;
Output_N54=step(Output_N53,(*sc_set0.UserUniforms).Port_Input1_N054);
float4 Output_N51=float4(0.0);
Output_N51=mix(Output_N150,Output_N120,float4(Output_N54));
float4 Output_N75=float4(0.0);
float4 param_9=float4(1.0);
float4 param_10=float4(1.0,0.0,0.0,0.0);
ssGlobals param_12=Globals;
float4 param_11;
if ((int(outerEdgePBR_tmp)!=0))
{
float4 l9_597=float4(0.0);
float4 l9_598=float4(0.0);
float4 l9_599=float4(0.0);
float4 l9_600=float4(0.0);
float4 l9_601=(*sc_set0.UserUniforms).Port_Default_N046;
ssGlobals l9_602=param_12;
float4 l9_603;
if (DROPLIST_OUTER_EDGE_MODE_tmp==0)
{
float2 l9_604=float2(0.0);
l9_604=l9_602.Surface_UVCoord0;
float2 l9_605=float2(0.0);
float2 l9_606=(*sc_set0.UserUniforms).outerEdgeTexScale;
l9_605=l9_606;
float2 l9_607=float2(0.0);
float2 l9_608=(*sc_set0.UserUniforms).outerEdgeTexOffset;
l9_607=l9_608;
float2 l9_609=float2(0.0);
l9_609=(l9_604*l9_605)+l9_607;
float4 l9_610=float4(0.0);
int l9_611;
if ((int(outerEdgeTexHasSwappedViews_tmp)!=0))
{
int l9_612=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_612=0;
}
else
{
l9_612=in.varStereoViewID;
}
int l9_613=l9_612;
l9_611=1-l9_613;
}
else
{
int l9_614=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_614=0;
}
else
{
l9_614=in.varStereoViewID;
}
int l9_615=l9_614;
l9_611=l9_615;
}
int l9_616=l9_611;
int l9_617=outerEdgeTexLayout_tmp;
int l9_618=l9_616;
float2 l9_619=l9_609;
bool l9_620=(int(SC_USE_UV_TRANSFORM_outerEdgeTex_tmp)!=0);
float3x3 l9_621=(*sc_set0.UserUniforms).outerEdgeTexTransform;
int2 l9_622=int2(SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex_tmp,SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex_tmp);
bool l9_623=(int(SC_USE_UV_MIN_MAX_outerEdgeTex_tmp)!=0);
float4 l9_624=(*sc_set0.UserUniforms).outerEdgeTexUvMinMax;
bool l9_625=(int(SC_USE_CLAMP_TO_BORDER_outerEdgeTex_tmp)!=0);
float4 l9_626=(*sc_set0.UserUniforms).outerEdgeTexBorderColor;
float l9_627=0.0;
bool l9_628=l9_625&&(!l9_623);
float l9_629=1.0;
float l9_630=l9_619.x;
int l9_631=l9_622.x;
if (l9_631==1)
{
l9_630=fract(l9_630);
}
else
{
if (l9_631==2)
{
float l9_632=fract(l9_630);
float l9_633=l9_630-l9_632;
float l9_634=step(0.25,fract(l9_633*0.5));
l9_630=mix(l9_632,1.0-l9_632,fast::clamp(l9_634,0.0,1.0));
}
}
float l9_635=l9_630;
l9_619.x=l9_635;
float l9_636=l9_619.y;
int l9_637=l9_622.y;
if (l9_637==1)
{
l9_636=fract(l9_636);
}
else
{
if (l9_637==2)
{
float l9_638=fract(l9_636);
float l9_639=l9_636-l9_638;
float l9_640=step(0.25,fract(l9_639*0.5));
l9_636=mix(l9_638,1.0-l9_638,fast::clamp(l9_640,0.0,1.0));
}
}
float l9_641=l9_636;
l9_619.y=l9_641;
if (l9_623)
{
bool l9_642=l9_625;
bool l9_643;
if (l9_642)
{
l9_643=l9_622.x==3;
}
else
{
l9_643=l9_642;
}
float l9_644=l9_619.x;
float l9_645=l9_624.x;
float l9_646=l9_624.z;
bool l9_647=l9_643;
float l9_648=l9_629;
float l9_649=fast::clamp(l9_644,l9_645,l9_646);
float l9_650=step(abs(l9_644-l9_649),9.9999997e-06);
l9_648*=(l9_650+((1.0-float(l9_647))*(1.0-l9_650)));
float l9_651=l9_649;
l9_629=l9_648;
l9_619.x=l9_651;
bool l9_652=l9_625;
bool l9_653;
if (l9_652)
{
l9_653=l9_622.y==3;
}
else
{
l9_653=l9_652;
}
float l9_654=l9_619.y;
float l9_655=l9_624.y;
float l9_656=l9_624.w;
bool l9_657=l9_653;
float l9_658=l9_629;
float l9_659=fast::clamp(l9_654,l9_655,l9_656);
float l9_660=step(abs(l9_654-l9_659),9.9999997e-06);
l9_658*=(l9_660+((1.0-float(l9_657))*(1.0-l9_660)));
float l9_661=l9_659;
l9_629=l9_658;
l9_619.y=l9_661;
}
float2 l9_662=l9_619;
bool l9_663=l9_620;
float3x3 l9_664=l9_621;
if (l9_663)
{
l9_662=float2((l9_664*float3(l9_662,1.0)).xy);
}
float2 l9_665=l9_662;
l9_619=l9_665;
float l9_666=l9_619.x;
int l9_667=l9_622.x;
bool l9_668=l9_628;
float l9_669=l9_629;
if ((l9_667==0)||(l9_667==3))
{
float l9_670=l9_666;
float l9_671=0.0;
float l9_672=1.0;
bool l9_673=l9_668;
float l9_674=l9_669;
float l9_675=fast::clamp(l9_670,l9_671,l9_672);
float l9_676=step(abs(l9_670-l9_675),9.9999997e-06);
l9_674*=(l9_676+((1.0-float(l9_673))*(1.0-l9_676)));
float l9_677=l9_675;
l9_669=l9_674;
l9_666=l9_677;
}
float l9_678=l9_666;
l9_629=l9_669;
l9_619.x=l9_678;
float l9_679=l9_619.y;
int l9_680=l9_622.y;
bool l9_681=l9_628;
float l9_682=l9_629;
if ((l9_680==0)||(l9_680==3))
{
float l9_683=l9_679;
float l9_684=0.0;
float l9_685=1.0;
bool l9_686=l9_681;
float l9_687=l9_682;
float l9_688=fast::clamp(l9_683,l9_684,l9_685);
float l9_689=step(abs(l9_683-l9_688),9.9999997e-06);
l9_687*=(l9_689+((1.0-float(l9_686))*(1.0-l9_689)));
float l9_690=l9_688;
l9_682=l9_687;
l9_679=l9_690;
}
float l9_691=l9_679;
l9_629=l9_682;
l9_619.y=l9_691;
float2 l9_692=l9_619;
int l9_693=l9_617;
int l9_694=l9_618;
float l9_695=l9_627;
float2 l9_696=l9_692;
int l9_697=l9_693;
int l9_698=l9_694;
float3 l9_699=float3(0.0);
if (l9_697==0)
{
l9_699=float3(l9_696,0.0);
}
else
{
if (l9_697==1)
{
l9_699=float3(l9_696.x,(l9_696.y*0.5)+(0.5-(float(l9_698)*0.5)),0.0);
}
else
{
l9_699=float3(l9_696,float(l9_698));
}
}
float3 l9_700=l9_699;
float3 l9_701=l9_700;
float4 l9_702=sc_set0.outerEdgeTex.sample(sc_set0.outerEdgeTexSmpSC,l9_701.xy,bias(l9_695));
float4 l9_703=l9_702;
if (l9_625)
{
l9_703=mix(l9_626,l9_703,float4(l9_629));
}
float4 l9_704=l9_703;
l9_610=l9_704;
l9_598=l9_610;
l9_603=l9_598;
}
else
{
if (DROPLIST_OUTER_EDGE_MODE_tmp==1)
{
float4 l9_705=float4(0.0);
float4 l9_706=(*sc_set0.UserUniforms).outerEdgeStartingColor;
l9_705=l9_706;
float4 l9_707=float4(0.0);
l9_707=l9_705;
float4 l9_708=float4(0.0);
float4 l9_709=(*sc_set0.UserUniforms).outerEdgeEndingColor;
l9_708=l9_709;
float4 l9_710=float4(0.0);
l9_710=l9_708;
float2 l9_711=float2(0.0);
l9_711=l9_602.Surface_UVCoord0;
float2 l9_712=float2(0.0);
l9_712=(((l9_711-float2((*sc_set0.UserUniforms).Port_RangeMinA_N033))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N033-(*sc_set0.UserUniforms).Port_RangeMinA_N033)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N033-(*sc_set0.UserUniforms).Port_RangeMinB_N033))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N033);
float2 l9_713=float2(0.0);
l9_713=(*sc_set0.UserUniforms).Port_Import_N017;
float2 l9_714=float2(0.0);
l9_714=((l9_712-(*sc_set0.UserUniforms).Port_Center_N047)*l9_713)+(*sc_set0.UserUniforms).Port_Center_N047;
float2 l9_715=float2(0.0);
l9_715=(*sc_set0.UserUniforms).Port_Import_N058;
float2 l9_716=float2(0.0);
l9_716=l9_714-l9_715;
float l9_717=0.0;
float l9_718=(*sc_set0.UserUniforms).outerEdgeGradientRamp;
l9_717=l9_718;
float l9_719=0.0;
l9_719=(((l9_717-(*sc_set0.UserUniforms).Port_RangeMinA_N153)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N153-(*sc_set0.UserUniforms).Port_RangeMinA_N153)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N153-(*sc_set0.UserUniforms).Port_RangeMinB_N153))+(*sc_set0.UserUniforms).Port_RangeMinB_N153;
float2 l9_720=float2(0.0);
l9_720=float2(0.0,float2(l9_719).y);
float2 l9_721=float2(0.0);
l9_721=l9_720;
float2 l9_722=float2(0.0);
l9_722=l9_721-l9_715;
float l9_723=0.0;
l9_723=dot(l9_716,l9_722);
float l9_724=0.0;
l9_724=dot(l9_722,l9_722);
float l9_725=0.0;
l9_725=l9_723/(l9_724+1.234e-06);
float l9_726=0.0;
l9_726=fast::clamp(l9_725+0.001,(*sc_set0.UserUniforms).Port_Input1_N065+0.001,(*sc_set0.UserUniforms).Port_Input2_N065+0.001)-0.001;
float l9_727=0.0;
l9_727=smoothstep((*sc_set0.UserUniforms).Port_Input0_N066,(*sc_set0.UserUniforms).Port_Input1_N066,l9_726);
float4 l9_728=float4(0.0);
l9_728=mix(l9_707,l9_710,float4(l9_727));
float4 l9_729=float4(0.0);
l9_729=l9_728;
l9_599=l9_729;
l9_603=l9_599;
}
else
{
if (DROPLIST_OUTER_EDGE_MODE_tmp==2)
{
float4 l9_730=float4(0.0);
float4 l9_731=(*sc_set0.UserUniforms).outerEdgeStartingColor;
l9_730=l9_731;
l9_600=l9_730;
l9_603=l9_600;
}
else
{
l9_603=l9_601;
}
}
}
l9_597=l9_603;
float l9_732=0.0;
float l9_733=(*sc_set0.UserUniforms).outerEdgeMetallic;
l9_732=l9_733;
float l9_734=0.0;
float l9_735=(*sc_set0.UserUniforms).outerRoughness;
l9_734=l9_735;
float4 l9_736=float4(0.0);
float3 l9_737=l9_597.xyz;
float l9_738=(*sc_set0.UserUniforms).Port_Opacity_N057;
float3 l9_739=(*sc_set0.UserUniforms).Port_Emissive_N057;
float l9_740=l9_732;
float l9_741=l9_734;
float3 l9_742=(*sc_set0.UserUniforms).Port_AO_N057;
float3 l9_743=(*sc_set0.UserUniforms).Port_SpecularAO_N057;
ssGlobals l9_744=param_12;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_744.BumpedNormal=l9_744.VertexNormal_WorldSpace;
}
float l9_745=l9_738;
if (sc_BlendMode_tmp==8)
{
if (l9_745<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_746=gl_FragCoord;
float2 l9_747=floor(mod(l9_746.xy,float2(4.0)));
float l9_748=(mod(dot(l9_747,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_745<l9_748)
{
discard_fragment();
}
}
l9_737=fast::max(l9_737,float3(0.0));
float4 l9_749;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_749=float4(l9_737,l9_738);
}
else
{
l9_740=fast::clamp(l9_740,0.0,1.0);
l9_741=fast::clamp(l9_741,0.0,1.0);
float3 l9_750=l9_737;
float l9_751=l9_738;
float3 l9_752=l9_744.BumpedNormal;
float3 l9_753=l9_744.PositionWS;
float3 l9_754=l9_744.ViewDirWS;
float3 l9_755=l9_739;
float l9_756=l9_740;
float l9_757=l9_741;
float3 l9_758=l9_742;
float3 l9_759=l9_743;
l9_749=ngsCalculateLighting(l9_750,l9_751,l9_752,l9_753,l9_754,l9_755,l9_756,l9_757,l9_758,l9_759,in.varStereoViewID,sc_set0.sc_EnvmapDiffuse,sc_set0.sc_EnvmapDiffuseSmpSC,sc_set0.sc_EnvmapSpecular,sc_set0.sc_EnvmapSpecularSmpSC,sc_set0.sc_ScreenTexture,sc_set0.sc_ScreenTextureSmpSC,sc_set0.sc_RayTracingReflections,sc_set0.sc_RayTracingReflectionsSmpSC,sc_set0.sc_RayTracingGlobalIllumination,sc_set0.sc_RayTracingGlobalIlluminationSmpSC,sc_set0.sc_RayTracingShadows,sc_set0.sc_RayTracingShadowsSmpSC,gl_FragCoord,(*sc_set1.sc_CameraUBO),(*sc_set2.sc_DrawCallUBO),in.varShadowTex,sc_set0.sc_ShadowTexture,sc_set0.sc_ShadowTextureSmpSC,(*sc_set0.UserUniforms),sc_set0.sc_ShadowMapTexture,sc_set0.sc_ShadowMapTextureSmpSC,(*sc_set1.sc_LightingUBO),in.varPosAndMotion,in.varNormalAndMotion,out.sc_FragData0,sc_set0.sc_SSAOTexture,sc_set0.sc_SSAOTextureSmpSC,(*sc_set2.sc_RTCasterUBO),(*sc_set2.sc_RTReceiverUBO),sc_set0.sc_SpecularCubemap,sc_set0.sc_SpecularCubemapSmpSC);
}
l9_749=fast::max(l9_749,float4(0.0));
l9_736=l9_749;
param_9=l9_736;
param_11=param_9;
}
else
{
float4 l9_760=float4(0.0);
float4 l9_761=float4(0.0);
float4 l9_762=float4(0.0);
float4 l9_763=float4(0.0);
float4 l9_764=(*sc_set0.UserUniforms).Port_Default_N046;
ssGlobals l9_765=param_12;
float4 l9_766;
if (DROPLIST_OUTER_EDGE_MODE_tmp==0)
{
float2 l9_767=float2(0.0);
l9_767=l9_765.Surface_UVCoord0;
float2 l9_768=float2(0.0);
float2 l9_769=(*sc_set0.UserUniforms).outerEdgeTexScale;
l9_768=l9_769;
float2 l9_770=float2(0.0);
float2 l9_771=(*sc_set0.UserUniforms).outerEdgeTexOffset;
l9_770=l9_771;
float2 l9_772=float2(0.0);
l9_772=(l9_767*l9_768)+l9_770;
float4 l9_773=float4(0.0);
int l9_774;
if ((int(outerEdgeTexHasSwappedViews_tmp)!=0))
{
int l9_775=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_775=0;
}
else
{
l9_775=in.varStereoViewID;
}
int l9_776=l9_775;
l9_774=1-l9_776;
}
else
{
int l9_777=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_777=0;
}
else
{
l9_777=in.varStereoViewID;
}
int l9_778=l9_777;
l9_774=l9_778;
}
int l9_779=l9_774;
int l9_780=outerEdgeTexLayout_tmp;
int l9_781=l9_779;
float2 l9_782=l9_772;
bool l9_783=(int(SC_USE_UV_TRANSFORM_outerEdgeTex_tmp)!=0);
float3x3 l9_784=(*sc_set0.UserUniforms).outerEdgeTexTransform;
int2 l9_785=int2(SC_SOFTWARE_WRAP_MODE_U_outerEdgeTex_tmp,SC_SOFTWARE_WRAP_MODE_V_outerEdgeTex_tmp);
bool l9_786=(int(SC_USE_UV_MIN_MAX_outerEdgeTex_tmp)!=0);
float4 l9_787=(*sc_set0.UserUniforms).outerEdgeTexUvMinMax;
bool l9_788=(int(SC_USE_CLAMP_TO_BORDER_outerEdgeTex_tmp)!=0);
float4 l9_789=(*sc_set0.UserUniforms).outerEdgeTexBorderColor;
float l9_790=0.0;
bool l9_791=l9_788&&(!l9_786);
float l9_792=1.0;
float l9_793=l9_782.x;
int l9_794=l9_785.x;
if (l9_794==1)
{
l9_793=fract(l9_793);
}
else
{
if (l9_794==2)
{
float l9_795=fract(l9_793);
float l9_796=l9_793-l9_795;
float l9_797=step(0.25,fract(l9_796*0.5));
l9_793=mix(l9_795,1.0-l9_795,fast::clamp(l9_797,0.0,1.0));
}
}
float l9_798=l9_793;
l9_782.x=l9_798;
float l9_799=l9_782.y;
int l9_800=l9_785.y;
if (l9_800==1)
{
l9_799=fract(l9_799);
}
else
{
if (l9_800==2)
{
float l9_801=fract(l9_799);
float l9_802=l9_799-l9_801;
float l9_803=step(0.25,fract(l9_802*0.5));
l9_799=mix(l9_801,1.0-l9_801,fast::clamp(l9_803,0.0,1.0));
}
}
float l9_804=l9_799;
l9_782.y=l9_804;
if (l9_786)
{
bool l9_805=l9_788;
bool l9_806;
if (l9_805)
{
l9_806=l9_785.x==3;
}
else
{
l9_806=l9_805;
}
float l9_807=l9_782.x;
float l9_808=l9_787.x;
float l9_809=l9_787.z;
bool l9_810=l9_806;
float l9_811=l9_792;
float l9_812=fast::clamp(l9_807,l9_808,l9_809);
float l9_813=step(abs(l9_807-l9_812),9.9999997e-06);
l9_811*=(l9_813+((1.0-float(l9_810))*(1.0-l9_813)));
float l9_814=l9_812;
l9_792=l9_811;
l9_782.x=l9_814;
bool l9_815=l9_788;
bool l9_816;
if (l9_815)
{
l9_816=l9_785.y==3;
}
else
{
l9_816=l9_815;
}
float l9_817=l9_782.y;
float l9_818=l9_787.y;
float l9_819=l9_787.w;
bool l9_820=l9_816;
float l9_821=l9_792;
float l9_822=fast::clamp(l9_817,l9_818,l9_819);
float l9_823=step(abs(l9_817-l9_822),9.9999997e-06);
l9_821*=(l9_823+((1.0-float(l9_820))*(1.0-l9_823)));
float l9_824=l9_822;
l9_792=l9_821;
l9_782.y=l9_824;
}
float2 l9_825=l9_782;
bool l9_826=l9_783;
float3x3 l9_827=l9_784;
if (l9_826)
{
l9_825=float2((l9_827*float3(l9_825,1.0)).xy);
}
float2 l9_828=l9_825;
l9_782=l9_828;
float l9_829=l9_782.x;
int l9_830=l9_785.x;
bool l9_831=l9_791;
float l9_832=l9_792;
if ((l9_830==0)||(l9_830==3))
{
float l9_833=l9_829;
float l9_834=0.0;
float l9_835=1.0;
bool l9_836=l9_831;
float l9_837=l9_832;
float l9_838=fast::clamp(l9_833,l9_834,l9_835);
float l9_839=step(abs(l9_833-l9_838),9.9999997e-06);
l9_837*=(l9_839+((1.0-float(l9_836))*(1.0-l9_839)));
float l9_840=l9_838;
l9_832=l9_837;
l9_829=l9_840;
}
float l9_841=l9_829;
l9_792=l9_832;
l9_782.x=l9_841;
float l9_842=l9_782.y;
int l9_843=l9_785.y;
bool l9_844=l9_791;
float l9_845=l9_792;
if ((l9_843==0)||(l9_843==3))
{
float l9_846=l9_842;
float l9_847=0.0;
float l9_848=1.0;
bool l9_849=l9_844;
float l9_850=l9_845;
float l9_851=fast::clamp(l9_846,l9_847,l9_848);
float l9_852=step(abs(l9_846-l9_851),9.9999997e-06);
l9_850*=(l9_852+((1.0-float(l9_849))*(1.0-l9_852)));
float l9_853=l9_851;
l9_845=l9_850;
l9_842=l9_853;
}
float l9_854=l9_842;
l9_792=l9_845;
l9_782.y=l9_854;
float2 l9_855=l9_782;
int l9_856=l9_780;
int l9_857=l9_781;
float l9_858=l9_790;
float2 l9_859=l9_855;
int l9_860=l9_856;
int l9_861=l9_857;
float3 l9_862=float3(0.0);
if (l9_860==0)
{
l9_862=float3(l9_859,0.0);
}
else
{
if (l9_860==1)
{
l9_862=float3(l9_859.x,(l9_859.y*0.5)+(0.5-(float(l9_861)*0.5)),0.0);
}
else
{
l9_862=float3(l9_859,float(l9_861));
}
}
float3 l9_863=l9_862;
float3 l9_864=l9_863;
float4 l9_865=sc_set0.outerEdgeTex.sample(sc_set0.outerEdgeTexSmpSC,l9_864.xy,bias(l9_858));
float4 l9_866=l9_865;
if (l9_788)
{
l9_866=mix(l9_789,l9_866,float4(l9_792));
}
float4 l9_867=l9_866;
l9_773=l9_867;
l9_761=l9_773;
l9_766=l9_761;
}
else
{
if (DROPLIST_OUTER_EDGE_MODE_tmp==1)
{
float4 l9_868=float4(0.0);
float4 l9_869=(*sc_set0.UserUniforms).outerEdgeStartingColor;
l9_868=l9_869;
float4 l9_870=float4(0.0);
l9_870=l9_868;
float4 l9_871=float4(0.0);
float4 l9_872=(*sc_set0.UserUniforms).outerEdgeEndingColor;
l9_871=l9_872;
float4 l9_873=float4(0.0);
l9_873=l9_871;
float2 l9_874=float2(0.0);
l9_874=l9_765.Surface_UVCoord0;
float2 l9_875=float2(0.0);
l9_875=(((l9_874-float2((*sc_set0.UserUniforms).Port_RangeMinA_N033))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N033-(*sc_set0.UserUniforms).Port_RangeMinA_N033)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N033-(*sc_set0.UserUniforms).Port_RangeMinB_N033))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N033);
float2 l9_876=float2(0.0);
l9_876=(*sc_set0.UserUniforms).Port_Import_N017;
float2 l9_877=float2(0.0);
l9_877=((l9_875-(*sc_set0.UserUniforms).Port_Center_N047)*l9_876)+(*sc_set0.UserUniforms).Port_Center_N047;
float2 l9_878=float2(0.0);
l9_878=(*sc_set0.UserUniforms).Port_Import_N058;
float2 l9_879=float2(0.0);
l9_879=l9_877-l9_878;
float l9_880=0.0;
float l9_881=(*sc_set0.UserUniforms).outerEdgeGradientRamp;
l9_880=l9_881;
float l9_882=0.0;
l9_882=(((l9_880-(*sc_set0.UserUniforms).Port_RangeMinA_N153)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N153-(*sc_set0.UserUniforms).Port_RangeMinA_N153)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N153-(*sc_set0.UserUniforms).Port_RangeMinB_N153))+(*sc_set0.UserUniforms).Port_RangeMinB_N153;
float2 l9_883=float2(0.0);
l9_883=float2(0.0,float2(l9_882).y);
float2 l9_884=float2(0.0);
l9_884=l9_883;
float2 l9_885=float2(0.0);
l9_885=l9_884-l9_878;
float l9_886=0.0;
l9_886=dot(l9_879,l9_885);
float l9_887=0.0;
l9_887=dot(l9_885,l9_885);
float l9_888=0.0;
l9_888=l9_886/(l9_887+1.234e-06);
float l9_889=0.0;
l9_889=fast::clamp(l9_888+0.001,(*sc_set0.UserUniforms).Port_Input1_N065+0.001,(*sc_set0.UserUniforms).Port_Input2_N065+0.001)-0.001;
float l9_890=0.0;
l9_890=smoothstep((*sc_set0.UserUniforms).Port_Input0_N066,(*sc_set0.UserUniforms).Port_Input1_N066,l9_889);
float4 l9_891=float4(0.0);
l9_891=mix(l9_870,l9_873,float4(l9_890));
float4 l9_892=float4(0.0);
l9_892=l9_891;
l9_762=l9_892;
l9_766=l9_762;
}
else
{
if (DROPLIST_OUTER_EDGE_MODE_tmp==2)
{
float4 l9_893=float4(0.0);
float4 l9_894=(*sc_set0.UserUniforms).outerEdgeStartingColor;
l9_893=l9_894;
l9_763=l9_893;
l9_766=l9_763;
}
else
{
l9_766=l9_764;
}
}
}
l9_760=l9_766;
param_10=l9_760;
param_11=param_10;
}
Output_N75=param_11;
float4 Output_N81=float4(0.0);
float4 param_13=float4(1.0);
float4 param_14=float4(1.0,0.0,0.0,0.0);
ssGlobals param_16=Globals;
float4 param_15;
if ((int(innerEdgePBR_tmp)!=0))
{
float4 l9_895=float4(0.0);
float4 l9_896=float4(0.0);
float4 l9_897=float4(0.0);
float4 l9_898=float4(0.0);
float4 l9_899=(*sc_set0.UserUniforms).Port_Default_N077;
ssGlobals l9_900=param_16;
float4 l9_901;
if (DROPLIST_INNER_EDGE_MODE_tmp==0)
{
float2 l9_902=float2(0.0);
l9_902=l9_900.Surface_UVCoord0;
float2 l9_903=float2(0.0);
float2 l9_904=(*sc_set0.UserUniforms).InnerEdgeTexScale;
l9_903=l9_904;
float2 l9_905=float2(0.0);
float2 l9_906=(*sc_set0.UserUniforms).InnerEdgeTexOffset;
l9_905=l9_906;
float2 l9_907=float2(0.0);
l9_907=(l9_902*l9_903)+l9_905;
float4 l9_908=float4(0.0);
int l9_909;
if ((int(InnerEdgeTexHasSwappedViews_tmp)!=0))
{
int l9_910=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_910=0;
}
else
{
l9_910=in.varStereoViewID;
}
int l9_911=l9_910;
l9_909=1-l9_911;
}
else
{
int l9_912=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_912=0;
}
else
{
l9_912=in.varStereoViewID;
}
int l9_913=l9_912;
l9_909=l9_913;
}
int l9_914=l9_909;
int l9_915=InnerEdgeTexLayout_tmp;
int l9_916=l9_914;
float2 l9_917=l9_907;
bool l9_918=(int(SC_USE_UV_TRANSFORM_InnerEdgeTex_tmp)!=0);
float3x3 l9_919=(*sc_set0.UserUniforms).InnerEdgeTexTransform;
int2 l9_920=int2(SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex_tmp,SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex_tmp);
bool l9_921=(int(SC_USE_UV_MIN_MAX_InnerEdgeTex_tmp)!=0);
float4 l9_922=(*sc_set0.UserUniforms).InnerEdgeTexUvMinMax;
bool l9_923=(int(SC_USE_CLAMP_TO_BORDER_InnerEdgeTex_tmp)!=0);
float4 l9_924=(*sc_set0.UserUniforms).InnerEdgeTexBorderColor;
float l9_925=0.0;
bool l9_926=l9_923&&(!l9_921);
float l9_927=1.0;
float l9_928=l9_917.x;
int l9_929=l9_920.x;
if (l9_929==1)
{
l9_928=fract(l9_928);
}
else
{
if (l9_929==2)
{
float l9_930=fract(l9_928);
float l9_931=l9_928-l9_930;
float l9_932=step(0.25,fract(l9_931*0.5));
l9_928=mix(l9_930,1.0-l9_930,fast::clamp(l9_932,0.0,1.0));
}
}
float l9_933=l9_928;
l9_917.x=l9_933;
float l9_934=l9_917.y;
int l9_935=l9_920.y;
if (l9_935==1)
{
l9_934=fract(l9_934);
}
else
{
if (l9_935==2)
{
float l9_936=fract(l9_934);
float l9_937=l9_934-l9_936;
float l9_938=step(0.25,fract(l9_937*0.5));
l9_934=mix(l9_936,1.0-l9_936,fast::clamp(l9_938,0.0,1.0));
}
}
float l9_939=l9_934;
l9_917.y=l9_939;
if (l9_921)
{
bool l9_940=l9_923;
bool l9_941;
if (l9_940)
{
l9_941=l9_920.x==3;
}
else
{
l9_941=l9_940;
}
float l9_942=l9_917.x;
float l9_943=l9_922.x;
float l9_944=l9_922.z;
bool l9_945=l9_941;
float l9_946=l9_927;
float l9_947=fast::clamp(l9_942,l9_943,l9_944);
float l9_948=step(abs(l9_942-l9_947),9.9999997e-06);
l9_946*=(l9_948+((1.0-float(l9_945))*(1.0-l9_948)));
float l9_949=l9_947;
l9_927=l9_946;
l9_917.x=l9_949;
bool l9_950=l9_923;
bool l9_951;
if (l9_950)
{
l9_951=l9_920.y==3;
}
else
{
l9_951=l9_950;
}
float l9_952=l9_917.y;
float l9_953=l9_922.y;
float l9_954=l9_922.w;
bool l9_955=l9_951;
float l9_956=l9_927;
float l9_957=fast::clamp(l9_952,l9_953,l9_954);
float l9_958=step(abs(l9_952-l9_957),9.9999997e-06);
l9_956*=(l9_958+((1.0-float(l9_955))*(1.0-l9_958)));
float l9_959=l9_957;
l9_927=l9_956;
l9_917.y=l9_959;
}
float2 l9_960=l9_917;
bool l9_961=l9_918;
float3x3 l9_962=l9_919;
if (l9_961)
{
l9_960=float2((l9_962*float3(l9_960,1.0)).xy);
}
float2 l9_963=l9_960;
l9_917=l9_963;
float l9_964=l9_917.x;
int l9_965=l9_920.x;
bool l9_966=l9_926;
float l9_967=l9_927;
if ((l9_965==0)||(l9_965==3))
{
float l9_968=l9_964;
float l9_969=0.0;
float l9_970=1.0;
bool l9_971=l9_966;
float l9_972=l9_967;
float l9_973=fast::clamp(l9_968,l9_969,l9_970);
float l9_974=step(abs(l9_968-l9_973),9.9999997e-06);
l9_972*=(l9_974+((1.0-float(l9_971))*(1.0-l9_974)));
float l9_975=l9_973;
l9_967=l9_972;
l9_964=l9_975;
}
float l9_976=l9_964;
l9_927=l9_967;
l9_917.x=l9_976;
float l9_977=l9_917.y;
int l9_978=l9_920.y;
bool l9_979=l9_926;
float l9_980=l9_927;
if ((l9_978==0)||(l9_978==3))
{
float l9_981=l9_977;
float l9_982=0.0;
float l9_983=1.0;
bool l9_984=l9_979;
float l9_985=l9_980;
float l9_986=fast::clamp(l9_981,l9_982,l9_983);
float l9_987=step(abs(l9_981-l9_986),9.9999997e-06);
l9_985*=(l9_987+((1.0-float(l9_984))*(1.0-l9_987)));
float l9_988=l9_986;
l9_980=l9_985;
l9_977=l9_988;
}
float l9_989=l9_977;
l9_927=l9_980;
l9_917.y=l9_989;
float2 l9_990=l9_917;
int l9_991=l9_915;
int l9_992=l9_916;
float l9_993=l9_925;
float2 l9_994=l9_990;
int l9_995=l9_991;
int l9_996=l9_992;
float3 l9_997=float3(0.0);
if (l9_995==0)
{
l9_997=float3(l9_994,0.0);
}
else
{
if (l9_995==1)
{
l9_997=float3(l9_994.x,(l9_994.y*0.5)+(0.5-(float(l9_996)*0.5)),0.0);
}
else
{
l9_997=float3(l9_994,float(l9_996));
}
}
float3 l9_998=l9_997;
float3 l9_999=l9_998;
float4 l9_1000=sc_set0.InnerEdgeTex.sample(sc_set0.InnerEdgeTexSmpSC,l9_999.xy,bias(l9_993));
float4 l9_1001=l9_1000;
if (l9_923)
{
l9_1001=mix(l9_924,l9_1001,float4(l9_927));
}
float4 l9_1002=l9_1001;
l9_908=l9_1002;
l9_896=l9_908;
l9_901=l9_896;
}
else
{
if (DROPLIST_INNER_EDGE_MODE_tmp==1)
{
float4 l9_1003=float4(0.0);
float4 l9_1004=(*sc_set0.UserUniforms).InnerEdgeStartingColor;
l9_1003=l9_1004;
float4 l9_1005=float4(0.0);
l9_1005=l9_1003;
float4 l9_1006=float4(0.0);
float4 l9_1007=(*sc_set0.UserUniforms).InnerEdgeEndingColor;
l9_1006=l9_1007;
float4 l9_1008=float4(0.0);
l9_1008=l9_1006;
float2 l9_1009=float2(0.0);
l9_1009=l9_900.Surface_UVCoord0;
float2 l9_1010=float2(0.0);
l9_1010=(((l9_1009-float2((*sc_set0.UserUniforms).Port_RangeMinA_N023))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N023-(*sc_set0.UserUniforms).Port_RangeMinA_N023)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N023-(*sc_set0.UserUniforms).Port_RangeMinB_N023))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N023);
float2 l9_1011=float2(0.0);
l9_1011=(*sc_set0.UserUniforms).Port_Import_N024;
float2 l9_1012=float2(0.0);
l9_1012=((l9_1010-(*sc_set0.UserUniforms).Port_Center_N025)*l9_1011)+(*sc_set0.UserUniforms).Port_Center_N025;
float2 l9_1013=float2(0.0);
l9_1013=(*sc_set0.UserUniforms).Port_Import_N026;
float2 l9_1014=float2(0.0);
l9_1014=l9_1012-l9_1013;
float l9_1015=0.0;
float l9_1016=(*sc_set0.UserUniforms).InnerEdgeGradientRamp;
l9_1015=l9_1016;
float l9_1017=0.0;
l9_1017=(((l9_1015-(*sc_set0.UserUniforms).Port_RangeMinA_N155)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N155-(*sc_set0.UserUniforms).Port_RangeMinA_N155)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N155-(*sc_set0.UserUniforms).Port_RangeMinB_N155))+(*sc_set0.UserUniforms).Port_RangeMinB_N155;
float2 l9_1018=float2(0.0);
l9_1018=float2(0.0,float2(l9_1017).y);
float2 l9_1019=float2(0.0);
l9_1019=l9_1018;
float2 l9_1020=float2(0.0);
l9_1020=l9_1019-l9_1013;
float l9_1021=0.0;
l9_1021=dot(l9_1014,l9_1020);
float l9_1022=0.0;
l9_1022=dot(l9_1020,l9_1020);
float l9_1023=0.0;
l9_1023=l9_1021/(l9_1022+1.234e-06);
float l9_1024=0.0;
l9_1024=fast::clamp(l9_1023+0.001,(*sc_set0.UserUniforms).Port_Input1_N034+0.001,(*sc_set0.UserUniforms).Port_Input2_N034+0.001)-0.001;
float l9_1025=0.0;
l9_1025=smoothstep((*sc_set0.UserUniforms).Port_Input0_N035,(*sc_set0.UserUniforms).Port_Input1_N035,l9_1024);
float4 l9_1026=float4(0.0);
l9_1026=mix(l9_1005,l9_1008,float4(l9_1025));
float4 l9_1027=float4(0.0);
l9_1027=l9_1026;
l9_897=l9_1027;
l9_901=l9_897;
}
else
{
if (DROPLIST_INNER_EDGE_MODE_tmp==2)
{
float4 l9_1028=float4(0.0);
float4 l9_1029=(*sc_set0.UserUniforms).InnerEdgeStartingColor;
l9_1028=l9_1029;
l9_898=l9_1028;
l9_901=l9_898;
}
else
{
l9_901=l9_899;
}
}
}
l9_895=l9_901;
float l9_1030=0.0;
float l9_1031=(*sc_set0.UserUniforms).InnerEdgeMetallic;
l9_1030=l9_1031;
float l9_1032=0.0;
float l9_1033=(*sc_set0.UserUniforms).InnerEdgeRoughness;
l9_1032=l9_1033;
float4 l9_1034=float4(0.0);
float3 l9_1035=l9_895.xyz;
float l9_1036=(*sc_set0.UserUniforms).Port_Opacity_N080;
float3 l9_1037=(*sc_set0.UserUniforms).Port_Emissive_N080;
float l9_1038=l9_1030;
float l9_1039=l9_1032;
float3 l9_1040=(*sc_set0.UserUniforms).Port_AO_N080;
float3 l9_1041=(*sc_set0.UserUniforms).Port_SpecularAO_N080;
ssGlobals l9_1042=param_16;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_1042.BumpedNormal=l9_1042.VertexNormal_WorldSpace;
}
float l9_1043=l9_1036;
if (sc_BlendMode_tmp==8)
{
if (l9_1043<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_1044=gl_FragCoord;
float2 l9_1045=floor(mod(l9_1044.xy,float2(4.0)));
float l9_1046=(mod(dot(l9_1045,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_1043<l9_1046)
{
discard_fragment();
}
}
l9_1035=fast::max(l9_1035,float3(0.0));
float4 l9_1047;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_1047=float4(l9_1035,l9_1036);
}
else
{
l9_1038=fast::clamp(l9_1038,0.0,1.0);
l9_1039=fast::clamp(l9_1039,0.0,1.0);
float3 l9_1048=l9_1035;
float l9_1049=l9_1036;
float3 l9_1050=l9_1042.BumpedNormal;
float3 l9_1051=l9_1042.PositionWS;
float3 l9_1052=l9_1042.ViewDirWS;
float3 l9_1053=l9_1037;
float l9_1054=l9_1038;
float l9_1055=l9_1039;
float3 l9_1056=l9_1040;
float3 l9_1057=l9_1041;
l9_1047=ngsCalculateLighting(l9_1048,l9_1049,l9_1050,l9_1051,l9_1052,l9_1053,l9_1054,l9_1055,l9_1056,l9_1057,in.varStereoViewID,sc_set0.sc_EnvmapDiffuse,sc_set0.sc_EnvmapDiffuseSmpSC,sc_set0.sc_EnvmapSpecular,sc_set0.sc_EnvmapSpecularSmpSC,sc_set0.sc_ScreenTexture,sc_set0.sc_ScreenTextureSmpSC,sc_set0.sc_RayTracingReflections,sc_set0.sc_RayTracingReflectionsSmpSC,sc_set0.sc_RayTracingGlobalIllumination,sc_set0.sc_RayTracingGlobalIlluminationSmpSC,sc_set0.sc_RayTracingShadows,sc_set0.sc_RayTracingShadowsSmpSC,gl_FragCoord,(*sc_set1.sc_CameraUBO),(*sc_set2.sc_DrawCallUBO),in.varShadowTex,sc_set0.sc_ShadowTexture,sc_set0.sc_ShadowTextureSmpSC,(*sc_set0.UserUniforms),sc_set0.sc_ShadowMapTexture,sc_set0.sc_ShadowMapTextureSmpSC,(*sc_set1.sc_LightingUBO),in.varPosAndMotion,in.varNormalAndMotion,out.sc_FragData0,sc_set0.sc_SSAOTexture,sc_set0.sc_SSAOTextureSmpSC,(*sc_set2.sc_RTCasterUBO),(*sc_set2.sc_RTReceiverUBO),sc_set0.sc_SpecularCubemap,sc_set0.sc_SpecularCubemapSmpSC);
}
l9_1047=fast::max(l9_1047,float4(0.0));
l9_1034=l9_1047;
param_13=l9_1034;
param_15=param_13;
}
else
{
float4 l9_1058=float4(0.0);
float4 l9_1059=float4(0.0);
float4 l9_1060=float4(0.0);
float4 l9_1061=float4(0.0);
float4 l9_1062=(*sc_set0.UserUniforms).Port_Default_N077;
ssGlobals l9_1063=param_16;
float4 l9_1064;
if (DROPLIST_INNER_EDGE_MODE_tmp==0)
{
float2 l9_1065=float2(0.0);
l9_1065=l9_1063.Surface_UVCoord0;
float2 l9_1066=float2(0.0);
float2 l9_1067=(*sc_set0.UserUniforms).InnerEdgeTexScale;
l9_1066=l9_1067;
float2 l9_1068=float2(0.0);
float2 l9_1069=(*sc_set0.UserUniforms).InnerEdgeTexOffset;
l9_1068=l9_1069;
float2 l9_1070=float2(0.0);
l9_1070=(l9_1065*l9_1066)+l9_1068;
float4 l9_1071=float4(0.0);
int l9_1072;
if ((int(InnerEdgeTexHasSwappedViews_tmp)!=0))
{
int l9_1073=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1073=0;
}
else
{
l9_1073=in.varStereoViewID;
}
int l9_1074=l9_1073;
l9_1072=1-l9_1074;
}
else
{
int l9_1075=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1075=0;
}
else
{
l9_1075=in.varStereoViewID;
}
int l9_1076=l9_1075;
l9_1072=l9_1076;
}
int l9_1077=l9_1072;
int l9_1078=InnerEdgeTexLayout_tmp;
int l9_1079=l9_1077;
float2 l9_1080=l9_1070;
bool l9_1081=(int(SC_USE_UV_TRANSFORM_InnerEdgeTex_tmp)!=0);
float3x3 l9_1082=(*sc_set0.UserUniforms).InnerEdgeTexTransform;
int2 l9_1083=int2(SC_SOFTWARE_WRAP_MODE_U_InnerEdgeTex_tmp,SC_SOFTWARE_WRAP_MODE_V_InnerEdgeTex_tmp);
bool l9_1084=(int(SC_USE_UV_MIN_MAX_InnerEdgeTex_tmp)!=0);
float4 l9_1085=(*sc_set0.UserUniforms).InnerEdgeTexUvMinMax;
bool l9_1086=(int(SC_USE_CLAMP_TO_BORDER_InnerEdgeTex_tmp)!=0);
float4 l9_1087=(*sc_set0.UserUniforms).InnerEdgeTexBorderColor;
float l9_1088=0.0;
bool l9_1089=l9_1086&&(!l9_1084);
float l9_1090=1.0;
float l9_1091=l9_1080.x;
int l9_1092=l9_1083.x;
if (l9_1092==1)
{
l9_1091=fract(l9_1091);
}
else
{
if (l9_1092==2)
{
float l9_1093=fract(l9_1091);
float l9_1094=l9_1091-l9_1093;
float l9_1095=step(0.25,fract(l9_1094*0.5));
l9_1091=mix(l9_1093,1.0-l9_1093,fast::clamp(l9_1095,0.0,1.0));
}
}
float l9_1096=l9_1091;
l9_1080.x=l9_1096;
float l9_1097=l9_1080.y;
int l9_1098=l9_1083.y;
if (l9_1098==1)
{
l9_1097=fract(l9_1097);
}
else
{
if (l9_1098==2)
{
float l9_1099=fract(l9_1097);
float l9_1100=l9_1097-l9_1099;
float l9_1101=step(0.25,fract(l9_1100*0.5));
l9_1097=mix(l9_1099,1.0-l9_1099,fast::clamp(l9_1101,0.0,1.0));
}
}
float l9_1102=l9_1097;
l9_1080.y=l9_1102;
if (l9_1084)
{
bool l9_1103=l9_1086;
bool l9_1104;
if (l9_1103)
{
l9_1104=l9_1083.x==3;
}
else
{
l9_1104=l9_1103;
}
float l9_1105=l9_1080.x;
float l9_1106=l9_1085.x;
float l9_1107=l9_1085.z;
bool l9_1108=l9_1104;
float l9_1109=l9_1090;
float l9_1110=fast::clamp(l9_1105,l9_1106,l9_1107);
float l9_1111=step(abs(l9_1105-l9_1110),9.9999997e-06);
l9_1109*=(l9_1111+((1.0-float(l9_1108))*(1.0-l9_1111)));
float l9_1112=l9_1110;
l9_1090=l9_1109;
l9_1080.x=l9_1112;
bool l9_1113=l9_1086;
bool l9_1114;
if (l9_1113)
{
l9_1114=l9_1083.y==3;
}
else
{
l9_1114=l9_1113;
}
float l9_1115=l9_1080.y;
float l9_1116=l9_1085.y;
float l9_1117=l9_1085.w;
bool l9_1118=l9_1114;
float l9_1119=l9_1090;
float l9_1120=fast::clamp(l9_1115,l9_1116,l9_1117);
float l9_1121=step(abs(l9_1115-l9_1120),9.9999997e-06);
l9_1119*=(l9_1121+((1.0-float(l9_1118))*(1.0-l9_1121)));
float l9_1122=l9_1120;
l9_1090=l9_1119;
l9_1080.y=l9_1122;
}
float2 l9_1123=l9_1080;
bool l9_1124=l9_1081;
float3x3 l9_1125=l9_1082;
if (l9_1124)
{
l9_1123=float2((l9_1125*float3(l9_1123,1.0)).xy);
}
float2 l9_1126=l9_1123;
l9_1080=l9_1126;
float l9_1127=l9_1080.x;
int l9_1128=l9_1083.x;
bool l9_1129=l9_1089;
float l9_1130=l9_1090;
if ((l9_1128==0)||(l9_1128==3))
{
float l9_1131=l9_1127;
float l9_1132=0.0;
float l9_1133=1.0;
bool l9_1134=l9_1129;
float l9_1135=l9_1130;
float l9_1136=fast::clamp(l9_1131,l9_1132,l9_1133);
float l9_1137=step(abs(l9_1131-l9_1136),9.9999997e-06);
l9_1135*=(l9_1137+((1.0-float(l9_1134))*(1.0-l9_1137)));
float l9_1138=l9_1136;
l9_1130=l9_1135;
l9_1127=l9_1138;
}
float l9_1139=l9_1127;
l9_1090=l9_1130;
l9_1080.x=l9_1139;
float l9_1140=l9_1080.y;
int l9_1141=l9_1083.y;
bool l9_1142=l9_1089;
float l9_1143=l9_1090;
if ((l9_1141==0)||(l9_1141==3))
{
float l9_1144=l9_1140;
float l9_1145=0.0;
float l9_1146=1.0;
bool l9_1147=l9_1142;
float l9_1148=l9_1143;
float l9_1149=fast::clamp(l9_1144,l9_1145,l9_1146);
float l9_1150=step(abs(l9_1144-l9_1149),9.9999997e-06);
l9_1148*=(l9_1150+((1.0-float(l9_1147))*(1.0-l9_1150)));
float l9_1151=l9_1149;
l9_1143=l9_1148;
l9_1140=l9_1151;
}
float l9_1152=l9_1140;
l9_1090=l9_1143;
l9_1080.y=l9_1152;
float2 l9_1153=l9_1080;
int l9_1154=l9_1078;
int l9_1155=l9_1079;
float l9_1156=l9_1088;
float2 l9_1157=l9_1153;
int l9_1158=l9_1154;
int l9_1159=l9_1155;
float3 l9_1160=float3(0.0);
if (l9_1158==0)
{
l9_1160=float3(l9_1157,0.0);
}
else
{
if (l9_1158==1)
{
l9_1160=float3(l9_1157.x,(l9_1157.y*0.5)+(0.5-(float(l9_1159)*0.5)),0.0);
}
else
{
l9_1160=float3(l9_1157,float(l9_1159));
}
}
float3 l9_1161=l9_1160;
float3 l9_1162=l9_1161;
float4 l9_1163=sc_set0.InnerEdgeTex.sample(sc_set0.InnerEdgeTexSmpSC,l9_1162.xy,bias(l9_1156));
float4 l9_1164=l9_1163;
if (l9_1086)
{
l9_1164=mix(l9_1087,l9_1164,float4(l9_1090));
}
float4 l9_1165=l9_1164;
l9_1071=l9_1165;
l9_1059=l9_1071;
l9_1064=l9_1059;
}
else
{
if (DROPLIST_INNER_EDGE_MODE_tmp==1)
{
float4 l9_1166=float4(0.0);
float4 l9_1167=(*sc_set0.UserUniforms).InnerEdgeStartingColor;
l9_1166=l9_1167;
float4 l9_1168=float4(0.0);
l9_1168=l9_1166;
float4 l9_1169=float4(0.0);
float4 l9_1170=(*sc_set0.UserUniforms).InnerEdgeEndingColor;
l9_1169=l9_1170;
float4 l9_1171=float4(0.0);
l9_1171=l9_1169;
float2 l9_1172=float2(0.0);
l9_1172=l9_1063.Surface_UVCoord0;
float2 l9_1173=float2(0.0);
l9_1173=(((l9_1172-float2((*sc_set0.UserUniforms).Port_RangeMinA_N023))/float2(((*sc_set0.UserUniforms).Port_RangeMaxA_N023-(*sc_set0.UserUniforms).Port_RangeMinA_N023)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N023-(*sc_set0.UserUniforms).Port_RangeMinB_N023))+float2((*sc_set0.UserUniforms).Port_RangeMinB_N023);
float2 l9_1174=float2(0.0);
l9_1174=(*sc_set0.UserUniforms).Port_Import_N024;
float2 l9_1175=float2(0.0);
l9_1175=((l9_1173-(*sc_set0.UserUniforms).Port_Center_N025)*l9_1174)+(*sc_set0.UserUniforms).Port_Center_N025;
float2 l9_1176=float2(0.0);
l9_1176=(*sc_set0.UserUniforms).Port_Import_N026;
float2 l9_1177=float2(0.0);
l9_1177=l9_1175-l9_1176;
float l9_1178=0.0;
float l9_1179=(*sc_set0.UserUniforms).InnerEdgeGradientRamp;
l9_1178=l9_1179;
float l9_1180=0.0;
l9_1180=(((l9_1178-(*sc_set0.UserUniforms).Port_RangeMinA_N155)/(((*sc_set0.UserUniforms).Port_RangeMaxA_N155-(*sc_set0.UserUniforms).Port_RangeMinA_N155)+1e-06))*((*sc_set0.UserUniforms).Port_RangeMaxB_N155-(*sc_set0.UserUniforms).Port_RangeMinB_N155))+(*sc_set0.UserUniforms).Port_RangeMinB_N155;
float2 l9_1181=float2(0.0);
l9_1181=float2(0.0,float2(l9_1180).y);
float2 l9_1182=float2(0.0);
l9_1182=l9_1181;
float2 l9_1183=float2(0.0);
l9_1183=l9_1182-l9_1176;
float l9_1184=0.0;
l9_1184=dot(l9_1177,l9_1183);
float l9_1185=0.0;
l9_1185=dot(l9_1183,l9_1183);
float l9_1186=0.0;
l9_1186=l9_1184/(l9_1185+1.234e-06);
float l9_1187=0.0;
l9_1187=fast::clamp(l9_1186+0.001,(*sc_set0.UserUniforms).Port_Input1_N034+0.001,(*sc_set0.UserUniforms).Port_Input2_N034+0.001)-0.001;
float l9_1188=0.0;
l9_1188=smoothstep((*sc_set0.UserUniforms).Port_Input0_N035,(*sc_set0.UserUniforms).Port_Input1_N035,l9_1187);
float4 l9_1189=float4(0.0);
l9_1189=mix(l9_1168,l9_1171,float4(l9_1188));
float4 l9_1190=float4(0.0);
l9_1190=l9_1189;
l9_1060=l9_1190;
l9_1064=l9_1060;
}
else
{
if (DROPLIST_INNER_EDGE_MODE_tmp==2)
{
float4 l9_1191=float4(0.0);
float4 l9_1192=(*sc_set0.UserUniforms).InnerEdgeStartingColor;
l9_1191=l9_1192;
l9_1061=l9_1191;
l9_1064=l9_1061;
}
else
{
l9_1064=l9_1062;
}
}
}
l9_1058=l9_1064;
param_14=l9_1058;
param_15=param_14;
}
Output_N81=param_15;
float Output_N42=0.0;
Output_N42=UVCoord_N52.y;
float Output_N43=0.0;
Output_N43=step(Output_N42,(*sc_set0.UserUniforms).Port_Input1_N043);
float4 Output_N0=float4(0.0);
Output_N0=mix(Output_N75,Output_N81,float4(Output_N43));
float Output_N12=0.0;
Output_N12=UVCoord_N52.y;
float Output_N14=0.0;
Output_N14=step(Output_N12,(*sc_set0.UserUniforms).Port_Input1_N014);
float4 Output_N13=float4(0.0);
Output_N13=mix(Output_N51,Output_N0,float4(Output_N14));
FinalColor=Output_N13;
if ((*sc_set2.sc_RTCasterUBO).sc_RayTracingCasterConfiguration.x!=0u)
{
float4 param_17=FinalColor;
if ((int(sc_RayTracingCasterForceOpaque_tmp)!=0))
{
param_17.w=1.0;
}
float4 l9_1193=fast::max(param_17,float4(0.0));
float4 param_18=l9_1193;
float4 l9_1194=param_18;
param_18=sc_ApplyShadingRateSimulation(l9_1194,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
param_18.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=param_18;
return out;
}
float4 param_19=FinalColor;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
float4 l9_1195=param_19;
float4 l9_1196=l9_1195;
float l9_1197=1.0;
if ((((sc_BlendMode_tmp==0)||(sc_BlendMode_tmp==5))||(sc_BlendMode_tmp==14))||(sc_BlendMode_tmp==16))
{
l9_1197=l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==4)
{
l9_1197=fast::clamp(l9_1196.w*2.0,0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==8)
{
l9_1197=1.0;
}
else
{
if (sc_BlendMode_tmp==1)
{
l9_1197=(1.0-dot(l9_1196.xyz,float3(0.33333001)))*l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==10)
{
l9_1197=(1.0-fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0))*l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==9)
{
l9_1197=fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0)*l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==2)
{
l9_1197=fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==7)
{
l9_1197=fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0)*l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==3)
{
l9_1197=dot(l9_1196.xyz,float3(0.33333001))*l9_1196.w;
}
else
{
if (sc_BlendMode_tmp==11)
{
l9_1197=1.0-fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==12)
{
l9_1197=fast::clamp(dot(l9_1196.xyz,float3(1.0)),0.0,1.0);
}
}
}
}
}
}
}
}
}
}
}
float l9_1198=l9_1197;
float l9_1199=l9_1198;
float l9_1200=(*sc_set2.sc_DrawCallUBO).sc_ShadowDensity*l9_1199;
float3 l9_1201=mix((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz,(*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz*l9_1195.xyz,float3((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.w));
float4 l9_1202=float4(l9_1201.x,l9_1201.y,l9_1201.z,l9_1200);
param_19=l9_1202;
}
else
{
if ((int(sc_RenderAlphaToColor_tmp)!=0))
{
param_19=float4(param_19.w);
}
else
{
if ((int(sc_BlendMode_Custom_tmp)!=0))
{
float4 l9_1203=param_19;
float4 l9_1204=float4(0.0);
float4 l9_1205=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_1206=out.sc_FragData0;
l9_1205=l9_1206;
}
else
{
float4 l9_1207=gl_FragCoord;
float2 l9_1208=l9_1207.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_1209=l9_1208;
float2 l9_1210=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_1211=1;
int l9_1212=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1212=0;
}
else
{
l9_1212=in.varStereoViewID;
}
int l9_1213=l9_1212;
int l9_1214=l9_1213;
float3 l9_1215=float3(l9_1209,0.0);
int l9_1216=l9_1211;
int l9_1217=l9_1214;
if (l9_1216==1)
{
l9_1215.y=((2.0*l9_1215.y)+float(l9_1217))-1.0;
}
float2 l9_1218=l9_1215.xy;
l9_1210=l9_1218;
}
else
{
l9_1210=l9_1209;
}
float2 l9_1219=l9_1210;
float2 l9_1220=l9_1219;
float2 l9_1221=l9_1220;
float2 l9_1222=l9_1221;
float l9_1223=0.0;
int l9_1224;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_1225=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1225=0;
}
else
{
l9_1225=in.varStereoViewID;
}
int l9_1226=l9_1225;
l9_1224=1-l9_1226;
}
else
{
int l9_1227=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_1227=0;
}
else
{
l9_1227=in.varStereoViewID;
}
int l9_1228=l9_1227;
l9_1224=l9_1228;
}
int l9_1229=l9_1224;
float2 l9_1230=l9_1222;
int l9_1231=sc_ScreenTextureLayout_tmp;
int l9_1232=l9_1229;
float l9_1233=l9_1223;
float2 l9_1234=l9_1230;
int l9_1235=l9_1231;
int l9_1236=l9_1232;
float3 l9_1237=float3(0.0);
if (l9_1235==0)
{
l9_1237=float3(l9_1234,0.0);
}
else
{
if (l9_1235==1)
{
l9_1237=float3(l9_1234.x,(l9_1234.y*0.5)+(0.5-(float(l9_1236)*0.5)),0.0);
}
else
{
l9_1237=float3(l9_1234,float(l9_1236));
}
}
float3 l9_1238=l9_1237;
float3 l9_1239=l9_1238;
float4 l9_1240=sc_set0.sc_ScreenTexture.sample(sc_set0.sc_ScreenTextureSmpSC,l9_1239.xy,bias(l9_1233));
float4 l9_1241=l9_1240;
float4 l9_1242=l9_1241;
l9_1205=l9_1242;
}
float4 l9_1243=l9_1205;
float3 l9_1244=l9_1243.xyz;
float3 l9_1245=l9_1244;
float3 l9_1246=l9_1203.xyz;
float3 l9_1247=definedBlend(l9_1245,l9_1246,in.varStereoViewID,(*sc_set0.UserUniforms),sc_set0.intensityTexture,sc_set0.intensityTextureSmpSC);
l9_1204=float4(l9_1247.x,l9_1247.y,l9_1247.z,l9_1204.w);
float3 l9_1248=mix(l9_1244,l9_1204.xyz,float3(l9_1203.w));
l9_1204=float4(l9_1248.x,l9_1248.y,l9_1248.z,l9_1204.w);
l9_1204.w=1.0;
float4 l9_1249=l9_1204;
param_19=l9_1249;
}
else
{
if ((int(sc_Voxelization_tmp)!=0))
{
float4 l9_1250=float4(in.varScreenPos.xyz,1.0);
param_19=l9_1250;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
float4 l9_1251=gl_FragCoord;
float l9_1252=fast::clamp(abs(l9_1251.z),0.0,1.0);
float4 l9_1253=float4(l9_1252,1.0-l9_1252,1.0,1.0);
param_19=l9_1253;
}
else
{
float4 l9_1254=param_19;
float4 l9_1255=float4(0.0);
if (sc_BlendMode_tmp==10)
{
l9_1255=float4(mix(float3(1.0),l9_1254.xyz,float3(l9_1254.w)),l9_1254.w);
}
else
{
if ((sc_BlendMode_tmp==3)||(sc_BlendMode_tmp==16))
{
float l9_1256=l9_1254.w;
if (sc_BlendMode_tmp==16)
{
l9_1256=fast::clamp(l9_1256,0.0,1.0);
}
l9_1255=float4(l9_1254.xyz*l9_1256,l9_1256);
}
else
{
l9_1255=l9_1254;
}
}
float4 l9_1257=l9_1255;
param_19=l9_1257;
}
}
}
}
}
float4 l9_1258=param_19;
FinalColor=l9_1258;
if ((*sc_set0.UserUniforms).PreviewEnabled==1)
{
if (PreviewInfo.Saved)
{
FinalColor=float4(PreviewInfo.Color);
}
else
{
FinalColor=float4(0.0);
}
}
float4 l9_1259=float4(0.0);
float4 Cost=l9_1259;
if (Cost.w>0.0)
{
FinalColor=Cost;
}
FinalColor=fast::max(FinalColor,float4(0.0));
float4 param_20=FinalColor;
FinalColor=sc_OutputMotionVectorIfNeeded(param_20,in.varPosAndMotion,in.varNormalAndMotion);
float4 param_21=FinalColor;
float4 l9_1260=param_21;
float4 l9_1261=l9_1260;
l9_1260=sc_ApplyShadingRateSimulation(l9_1261,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
l9_1260.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=l9_1260;
return out;
}
} // FRAGMENT SHADER

namespace SNAP_RECV {
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float3 BumpedNormal;
float3 ViewDirWS;
float3 PositionWS;
float3 VertexNormal_WorldSpace;
float2 Surface_UVCoord0;
};
struct sc_Camera_t
{
float3 position;
float aspect;
float2 clipPlanes;
};
struct sc_CameraUBO_obj
{
float4 sc_Time;
float4 sc_UniformConstants;
float4x4 sc_ViewProjectionMatrixArray[4];
float4x4 sc_ViewProjectionMatrixInverseArray[4];
float4x4 sc_ProjectionMatrixArray[4];
float4x4 sc_ProjectionMatrixInverseArray[4];
float4x4 sc_ViewMatrixArray[4];
float4x4 sc_ViewMatrixInverseArray[4];
float4x4 sc_PrevFrameViewProjectionMatrixArray[4];
float4 sc_CurrentRenderTargetDims;
float4 sc_WindowToViewportTransform;
float4 sc_StereoClipPlanes[2];
sc_Camera_t sc_Camera;
};
struct sc_RTReceiverUBO_obj
{
int sc_RayTracingReceiverEffectsMask;
float3 sc_RayTracingOriginScale;
uint sc_RayTracingReceiverMask;
float3 sc_RayTracingOriginOffset;
uint sc_RayTracingReceiverId;
};
struct ShadowMapParams_t
{
float4x4 params;
float4x4 lightSpaceMatrix;
float4x4 invLightSpaceMatrix;
};
struct userUniformsObj
{
ShadowMapParams_t sc_ShadowMapParams[1];
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
float4 sc_ShadowMapTextureSize;
float4 voxelization_params_0;
float4 voxelization_params_frustum_lrbt;
float4 voxelization_params_frustum_nf;
float3 voxelization_params_camera_pos;
float4x4 sc_ModelMatrixVoxelization;
float correctedIntensity;
float3x3 intensityTextureTransform;
float4 intensityTextureUvMinMax;
float4 intensityTextureBorderColor;
int PreviewEnabled;
float alphaTestThreshold;
float3x3 backCapTexTransform;
float4 backCapTexUvMinMax;
float4 backCapTexBorderColor;
float2 backCapTexScale;
float2 backCapTexOffset;
float4 backCapStartingColor;
float4 backCapEndingColor;
float backCapGradientRamp;
float backCapMetallic;
float backCapRoughness;
float3x3 frontCapTexTransform;
float4 frontCapTexUvMinMax;
float4 frontCapTexBorderColor;
float2 frontCapTexScale;
float2 frontCapTexOffset;
float4 frontCapStartingColor;
float4 frontCapEndingColor;
float frontCapGradientRamp;
float frontCapMetallic;
float frontCapRoughness;
float3x3 outerEdgeTexTransform;
float4 outerEdgeTexUvMinMax;
float4 outerEdgeTexBorderColor;
float2 outerEdgeTexScale;
float2 outerEdgeTexOffset;
float4 outerEdgeStartingColor;
float4 outerEdgeEndingColor;
float outerEdgeGradientRamp;
float outerEdgeMetallic;
float outerRoughness;
float3x3 InnerEdgeTexTransform;
float4 InnerEdgeTexUvMinMax;
float4 InnerEdgeTexBorderColor;
float2 InnerEdgeTexScale;
float2 InnerEdgeTexOffset;
float4 InnerEdgeStartingColor;
float4 InnerEdgeEndingColor;
float InnerEdgeGradientRamp;
float InnerEdgeMetallic;
float InnerEdgeRoughness;
float Port_Input0_N143;
float Port_Input1_N143;
float Port_RangeMinA_N132;
float Port_RangeMaxA_N132;
float Port_RangeMinB_N132;
float Port_RangeMaxB_N132;
float2 Port_Import_N133;
float2 Port_Center_N134;
float2 Port_Import_N135;
float Port_RangeMinA_N164;
float Port_RangeMaxA_N164;
float Port_RangeMinB_N164;
float Port_RangeMaxB_N164;
float Port_Input1_N142;
float Port_Input2_N142;
float4 Port_Default_N146;
float Port_Opacity_N149;
float3 Port_Normal_N149;
float3 Port_Emissive_N149;
float3 Port_AO_N149;
float3 Port_SpecularAO_N149;
float Port_Input0_N112;
float Port_Input1_N112;
float Port_RangeMinA_N101;
float Port_RangeMaxA_N101;
float Port_RangeMinB_N101;
float Port_RangeMaxB_N101;
float2 Port_Import_N102;
float2 Port_Center_N103;
float2 Port_Import_N104;
float Port_RangeMinA_N160;
float Port_RangeMaxA_N160;
float Port_RangeMinB_N160;
float Port_RangeMaxB_N160;
float Port_Input1_N111;
float Port_Input2_N111;
float4 Port_Default_N010;
float Port_Opacity_N118;
float3 Port_Normal_N118;
float3 Port_Emissive_N118;
float3 Port_AO_N118;
float3 Port_SpecularAO_N118;
float Port_Input1_N054;
float Port_Input0_N066;
float Port_Input1_N066;
float Port_RangeMinA_N033;
float Port_RangeMaxA_N033;
float Port_RangeMinB_N033;
float Port_RangeMaxB_N033;
float2 Port_Import_N017;
float2 Port_Center_N047;
float2 Port_Import_N058;
float Port_RangeMinA_N153;
float Port_RangeMaxA_N153;
float Port_RangeMinB_N153;
float Port_RangeMaxB_N153;
float Port_Input1_N065;
float Port_Input2_N065;
float4 Port_Default_N046;
float Port_Opacity_N057;
float3 Port_Normal_N057;
float3 Port_Emissive_N057;
float3 Port_AO_N057;
float3 Port_SpecularAO_N057;
float Port_Input0_N035;
float Port_Input1_N035;
float Port_RangeMinA_N023;
float Port_RangeMaxA_N023;
float Port_RangeMinB_N023;
float Port_RangeMaxB_N023;
float2 Port_Import_N024;
float2 Port_Center_N025;
float2 Port_Import_N026;
float Port_RangeMinA_N155;
float Port_RangeMaxA_N155;
float Port_RangeMinB_N155;
float Port_RangeMaxB_N155;
float Port_Input1_N034;
float Port_Input2_N034;
float4 Port_Default_N077;
float Port_Opacity_N080;
float3 Port_Normal_N080;
float3 Port_Emissive_N080;
float3 Port_AO_N080;
float3 Port_SpecularAO_N080;
float Port_Input1_N043;
float Port_Input1_N014;
float depthRef;
};
struct sc_PointLight_t
{
float falloffRangeSqr;
float falloffRangeNegInvSqrSqr;
float angleScale;
float angleOffset;
float3 direction;
float3 position;
float4 color;
int shadowMapParamsIndex;
};
struct sc_DirectionalLight_t
{
float3 direction;
float4 color;
int shadowMapParamsIndex;
};
struct sc_AmbientLight_t
{
float3 color;
float intensity;
};
struct sc_SphericalGaussianLight_t
{
float3 color;
float sharpness;
float3 axis;
};
struct sc_LightEstimationData_t
{
sc_SphericalGaussianLight_t sg[12];
float3 ambientLight;
};
struct sc_LightingUBO_obj
{
sc_PointLight_t sc_PointLights[5];
sc_DirectionalLight_t sc_DirectionalLights[3];
sc_AmbientLight_t sc_AmbientLights[3];
sc_LightEstimationData_t sc_LightEstimationData;
float3 sc_EnvmapRotation;
float2 sc_EnvmapRotationSinCos;
float sc_EnvmapExposure;
float3 sc_Sh[9];
float sc_ShIntensity;
float4 sc_EnvmapDiffuseSize;
float4 sc_EnvmapDiffuseDims;
float4 sc_EnvmapDiffuseView;
float4 sc_EnvmapSpecularSize;
float4 sc_EnvmapSpecularDims;
float4 sc_EnvmapSpecularView;
float4 sc_SpecularCubemapSize;
};
struct sc_DrawCallUBO_obj
{
float4x4 sc_ModelMatrix;
float4x4 sc_ModelMatrixInverse;
float3x3 sc_NormalMatrix;
float sc_ShadowDensity;
float4 sc_ShadowColor;
float4x4 sc_ProjectorMatrix;
float4 weights0;
float4 weights1;
int sc_ViewMask;
};
struct sc_Bone_t
{
float4 boneMatrix[3];
float4 normalMatrix[3];
};
struct sc_BonesUBO_obj
{
sc_Bone_t sc_Bones[1];
};
struct sc_RTCasterUBO_obj
{
uint4 sc_RayTracingCasterConfiguration;
uint4 sc_RayTracingCasterOffsetPNTC;
uint4 sc_RayTracingCasterOffsetTexture;
uint4 sc_RayTracingCasterFormatPNTC;
uint4 sc_RayTracingCasterFormatTexture;
};
struct sc_RayTracingCasterIndexBuffer_obj
{
uint sc_RayTracingCasterTriangles[1];
};
struct sc_RayTracingCasterVertexBuffer_obj
{
float sc_RayTracingCasterVertices[1];
};
struct sc_RayTracingCasterNonAnimatedVertexBuffer_obj
{
float sc_RayTracingCasterNonAnimatedVertices[1];
};
struct sc_Set0
{
const device sc_RayTracingCasterIndexBuffer_obj* sc_RayTracingCasterIndexBuffer [[id(0)]];
const device sc_RayTracingCasterVertexBuffer_obj* sc_RayTracingCasterVertexBuffer [[id(1)]];
const device sc_RayTracingCasterNonAnimatedVertexBuffer_obj* sc_RayTracingCasterNonAnimatedVertexBuffer [[id(2)]];
constant userUniformsObj* UserUniforms [[id(3)]];
texture2d<float> InnerEdgeTex [[id(4)]];
texture2d<float> backCapTex [[id(5)]];
texture2d<float> frontCapTex [[id(6)]];
texture2d<float> intensityTexture [[id(7)]];
texture2d<float> outerEdgeTex [[id(8)]];
texture2d<float> sc_EnvmapDiffuse [[id(9)]];
texture2d<float> sc_EnvmapSpecular [[id(10)]];
texture2d<float> sc_RayTracingGlobalIllumination [[id(19)]];
texture2d<uint> sc_RayTracingHitCasterIdAndBarycentric [[id(20)]];
texture2d<float> sc_RayTracingRayDirection [[id(21)]];
texture2d<float> sc_RayTracingReflections [[id(22)]];
texture2d<float> sc_RayTracingShadows [[id(23)]];
texture2d<float> sc_SSAOTexture [[id(24)]];
texture2d<float> sc_ScreenTexture [[id(25)]];
depth2d<float> sc_ShadowMapTexture [[id(27)]];
texture2d<float> sc_ShadowTexture [[id(28)]];
texturecube<float> sc_SpecularCubemap [[id(29)]];
sampler InnerEdgeTexSmpSC [[id(31)]];
sampler backCapTexSmpSC [[id(32)]];
sampler frontCapTexSmpSC [[id(33)]];
sampler intensityTextureSmpSC [[id(34)]];
sampler outerEdgeTexSmpSC [[id(35)]];
sampler sc_EnvmapDiffuseSmpSC [[id(36)]];
sampler sc_EnvmapSpecularSmpSC [[id(37)]];
sampler sc_RayTracingGlobalIlluminationSmpSC [[id(39)]];
sampler sc_RayTracingHitCasterIdAndBarycentricSmpSC [[id(40)]];
sampler sc_RayTracingRayDirectionSmpSC [[id(41)]];
sampler sc_RayTracingReflectionsSmpSC [[id(42)]];
sampler sc_RayTracingShadowsSmpSC [[id(43)]];
sampler sc_SSAOTextureSmpSC [[id(44)]];
sampler sc_ScreenTextureSmpSC [[id(45)]];
sampler sc_ShadowMapTextureSmpSC [[id(47)]];
sampler sc_ShadowTextureSmpSC [[id(48)]];
sampler sc_SpecularCubemapSmpSC [[id(49)]];
};
struct sc_Set1
{
constant sc_LightingUBO_obj* sc_LightingUBO [[id(0)]];
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_RTReceiverUBO_obj* sc_RTReceiverUBO [[id(4)]];
constant sc_RTCasterUBO_obj* sc_RTCasterUBO [[id(5)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_recv_out
{
uint4 sc_RayTracingPositionAndMask [[color(0)]];
uint4 sc_RayTracingNormalAndMore [[color(1)]];
};
struct main_recv_in
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
float2 varShadowTex [[user(locn7)]];
int varStereoViewID [[user(locn8)]];
float varClipDistance [[user(locn9)]];
float4 PreviewVertexColor [[user(locn11)]];
float PreviewVertexSaved [[user(locn12)]];
};
// Implementation of the GLSL mod() function,which is slightly different than Metal fmod()
template<typename Tx,typename Ty>
Tx mod(Tx x,Ty y)
{
return x-y*floor(x/y);
}
fragment main_recv_out main_recv(main_recv_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],float4 gl_FragCoord [[position]])
{
main_recv_out out={};
if ((int(sc_DepthOnly_tmp)!=0))
{
return out;
}
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
Globals.BumpedNormal=float3(0.0);
Globals.ViewDirWS=normalize((*sc_set1.sc_CameraUBO).sc_Camera.position-in.varPosAndMotion.xyz);
Globals.PositionWS=in.varPosAndMotion.xyz;
Globals.VertexNormal_WorldSpace=normalize(in.varNormalAndMotion.xyz);
Globals.Surface_UVCoord0=in.varTex01.xy;
ssGlobals param=Globals;
if ((int(backCapPBR_tmp)!=0))
{
float l9_0=0.0;
float l9_1=(*sc_set0.UserUniforms).backCapRoughness;
l9_0=l9_1;
float l9_2=(*sc_set0.UserUniforms).Port_Opacity_N149;
float l9_3=l9_0;
ssGlobals l9_4=param;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_4.BumpedNormal=l9_4.VertexNormal_WorldSpace;
}
float l9_5=l9_2;
if (sc_BlendMode_tmp==8)
{
if (l9_5<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_6=gl_FragCoord;
float2 l9_7=floor(mod(l9_6.xy,float2(4.0)));
float l9_8=(mod(dot(l9_7,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_5<l9_8)
{
discard_fragment();
}
}
float3 l9_9=l9_4.PositionWS;
float3 l9_10=l9_4.BumpedNormal;
float l9_11=l9_3;
float3 l9_12=l9_9;
float3 l9_13=l9_10;
float l9_14=l9_11;
uint l9_15=0u;
uint3 l9_16=uint3(round((l9_12-(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginOffset)*(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginScale));
out.sc_RayTracingPositionAndMask=uint4(l9_16.x,l9_16.y,l9_16.z,out.sc_RayTracingPositionAndMask.w);
out.sc_RayTracingPositionAndMask.w=(*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverMask;
float3 l9_17=l9_13;
float l9_18=dot(abs(l9_17),float3(1.0));
l9_17/=float3(l9_18);
float2 l9_19=float2(fast::clamp(-l9_17.z,0.0,1.0));
float2 l9_20=l9_17.xy+mix(-l9_19,l9_19,step(float2(0.0),l9_17.xy));
uint l9_21=as_type<uint>(half2(l9_20));
uint2 l9_22=uint2(l9_21&65535u,l9_21>>16u);
out.sc_RayTracingNormalAndMore=uint4(l9_22.x,l9_22.y,out.sc_RayTracingNormalAndMore.z,out.sc_RayTracingNormalAndMore.w);
out.sc_RayTracingNormalAndMore.z=l9_15;
uint l9_23=uint(fast::clamp(l9_14,0.0,1.0)*1000.0);
l9_23 |= (((*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverId%32u)<<10u);
out.sc_RayTracingNormalAndMore.w=l9_23;
}
else
{
}
ssGlobals param_1=Globals;
if ((int(frontCapPBR_tmp)!=0))
{
float l9_24=0.0;
float l9_25=(*sc_set0.UserUniforms).frontCapRoughness;
l9_24=l9_25;
float l9_26=(*sc_set0.UserUniforms).Port_Opacity_N118;
float l9_27=l9_24;
ssGlobals l9_28=param_1;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_28.BumpedNormal=l9_28.VertexNormal_WorldSpace;
}
float l9_29=l9_26;
if (sc_BlendMode_tmp==8)
{
if (l9_29<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_30=gl_FragCoord;
float2 l9_31=floor(mod(l9_30.xy,float2(4.0)));
float l9_32=(mod(dot(l9_31,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_29<l9_32)
{
discard_fragment();
}
}
float3 l9_33=l9_28.PositionWS;
float3 l9_34=l9_28.BumpedNormal;
float l9_35=l9_27;
float3 l9_36=l9_33;
float3 l9_37=l9_34;
float l9_38=l9_35;
uint l9_39=0u;
uint3 l9_40=uint3(round((l9_36-(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginOffset)*(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginScale));
out.sc_RayTracingPositionAndMask=uint4(l9_40.x,l9_40.y,l9_40.z,out.sc_RayTracingPositionAndMask.w);
out.sc_RayTracingPositionAndMask.w=(*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverMask;
float3 l9_41=l9_37;
float l9_42=dot(abs(l9_41),float3(1.0));
l9_41/=float3(l9_42);
float2 l9_43=float2(fast::clamp(-l9_41.z,0.0,1.0));
float2 l9_44=l9_41.xy+mix(-l9_43,l9_43,step(float2(0.0),l9_41.xy));
uint l9_45=as_type<uint>(half2(l9_44));
uint2 l9_46=uint2(l9_45&65535u,l9_45>>16u);
out.sc_RayTracingNormalAndMore=uint4(l9_46.x,l9_46.y,out.sc_RayTracingNormalAndMore.z,out.sc_RayTracingNormalAndMore.w);
out.sc_RayTracingNormalAndMore.z=l9_39;
uint l9_47=uint(fast::clamp(l9_38,0.0,1.0)*1000.0);
l9_47 |= (((*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverId%32u)<<10u);
out.sc_RayTracingNormalAndMore.w=l9_47;
}
else
{
}
ssGlobals param_2=Globals;
if ((int(outerEdgePBR_tmp)!=0))
{
float l9_48=0.0;
float l9_49=(*sc_set0.UserUniforms).outerRoughness;
l9_48=l9_49;
float l9_50=(*sc_set0.UserUniforms).Port_Opacity_N057;
float l9_51=l9_48;
ssGlobals l9_52=param_2;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_52.BumpedNormal=l9_52.VertexNormal_WorldSpace;
}
float l9_53=l9_50;
if (sc_BlendMode_tmp==8)
{
if (l9_53<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_54=gl_FragCoord;
float2 l9_55=floor(mod(l9_54.xy,float2(4.0)));
float l9_56=(mod(dot(l9_55,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_53<l9_56)
{
discard_fragment();
}
}
float3 l9_57=l9_52.PositionWS;
float3 l9_58=l9_52.BumpedNormal;
float l9_59=l9_51;
float3 l9_60=l9_57;
float3 l9_61=l9_58;
float l9_62=l9_59;
uint l9_63=0u;
uint3 l9_64=uint3(round((l9_60-(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginOffset)*(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginScale));
out.sc_RayTracingPositionAndMask=uint4(l9_64.x,l9_64.y,l9_64.z,out.sc_RayTracingPositionAndMask.w);
out.sc_RayTracingPositionAndMask.w=(*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverMask;
float3 l9_65=l9_61;
float l9_66=dot(abs(l9_65),float3(1.0));
l9_65/=float3(l9_66);
float2 l9_67=float2(fast::clamp(-l9_65.z,0.0,1.0));
float2 l9_68=l9_65.xy+mix(-l9_67,l9_67,step(float2(0.0),l9_65.xy));
uint l9_69=as_type<uint>(half2(l9_68));
uint2 l9_70=uint2(l9_69&65535u,l9_69>>16u);
out.sc_RayTracingNormalAndMore=uint4(l9_70.x,l9_70.y,out.sc_RayTracingNormalAndMore.z,out.sc_RayTracingNormalAndMore.w);
out.sc_RayTracingNormalAndMore.z=l9_63;
uint l9_71=uint(fast::clamp(l9_62,0.0,1.0)*1000.0);
l9_71 |= (((*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverId%32u)<<10u);
out.sc_RayTracingNormalAndMore.w=l9_71;
}
else
{
}
ssGlobals param_3=Globals;
if ((int(innerEdgePBR_tmp)!=0))
{
float l9_72=0.0;
float l9_73=(*sc_set0.UserUniforms).InnerEdgeRoughness;
l9_72=l9_73;
float l9_74=(*sc_set0.UserUniforms).Port_Opacity_N080;
float l9_75=l9_72;
ssGlobals l9_76=param_3;
if (!(int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
l9_76.BumpedNormal=l9_76.VertexNormal_WorldSpace;
}
float l9_77=l9_74;
if (sc_BlendMode_tmp==8)
{
if (l9_77<(*sc_set0.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_78=gl_FragCoord;
float2 l9_79=floor(mod(l9_78.xy,float2(4.0)));
float l9_80=(mod(dot(l9_79,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (l9_77<l9_80)
{
discard_fragment();
}
}
float3 l9_81=l9_76.PositionWS;
float3 l9_82=l9_76.BumpedNormal;
float l9_83=l9_75;
float3 l9_84=l9_81;
float3 l9_85=l9_82;
float l9_86=l9_83;
uint l9_87=0u;
uint3 l9_88=uint3(round((l9_84-(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginOffset)*(*sc_set2.sc_RTReceiverUBO).sc_RayTracingOriginScale));
out.sc_RayTracingPositionAndMask=uint4(l9_88.x,l9_88.y,l9_88.z,out.sc_RayTracingPositionAndMask.w);
out.sc_RayTracingPositionAndMask.w=(*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverMask;
float3 l9_89=l9_85;
float l9_90=dot(abs(l9_89),float3(1.0));
l9_89/=float3(l9_90);
float2 l9_91=float2(fast::clamp(-l9_89.z,0.0,1.0));
float2 l9_92=l9_89.xy+mix(-l9_91,l9_91,step(float2(0.0),l9_89.xy));
uint l9_93=as_type<uint>(half2(l9_92));
uint2 l9_94=uint2(l9_93&65535u,l9_93>>16u);
out.sc_RayTracingNormalAndMore=uint4(l9_94.x,l9_94.y,out.sc_RayTracingNormalAndMore.z,out.sc_RayTracingNormalAndMore.w);
out.sc_RayTracingNormalAndMore.z=l9_87;
uint l9_95=uint(fast::clamp(l9_86,0.0,1.0)*1000.0);
l9_95 |= (((*sc_set2.sc_RTReceiverUBO).sc_RayTracingReceiverId%32u)<<10u);
out.sc_RayTracingNormalAndMore.w=l9_95;
}
else
{
}
return out;
}
} // RECEIVER MODE SHADER
