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
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture [[function_constant(1)]];
constant bool SC_USE_CLAMP_TO_BORDER_intensityTexture_tmp = is_function_constant_defined(SC_USE_CLAMP_TO_BORDER_intensityTexture) ? SC_USE_CLAMP_TO_BORDER_intensityTexture : false;
constant bool SC_USE_UV_MIN_MAX_intensityTexture [[function_constant(2)]];
constant bool SC_USE_UV_MIN_MAX_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_MIN_MAX_intensityTexture) ? SC_USE_UV_MIN_MAX_intensityTexture : false;
constant bool SC_USE_UV_TRANSFORM_intensityTexture [[function_constant(3)]];
constant bool SC_USE_UV_TRANSFORM_intensityTexture_tmp = is_function_constant_defined(SC_USE_UV_TRANSFORM_intensityTexture) ? SC_USE_UV_TRANSFORM_intensityTexture : false;
constant bool intensityTextureHasSwappedViews [[function_constant(4)]];
constant bool intensityTextureHasSwappedViews_tmp = is_function_constant_defined(intensityTextureHasSwappedViews) ? intensityTextureHasSwappedViews : false;
constant bool sc_BlendMode_Custom [[function_constant(5)]];
constant bool sc_BlendMode_Custom_tmp = is_function_constant_defined(sc_BlendMode_Custom) ? sc_BlendMode_Custom : false;
constant bool sc_DepthOnly [[function_constant(6)]];
constant bool sc_DepthOnly_tmp = is_function_constant_defined(sc_DepthOnly) ? sc_DepthOnly : false;
constant bool sc_FramebufferFetch [[function_constant(7)]];
constant bool sc_FramebufferFetch_tmp = is_function_constant_defined(sc_FramebufferFetch) ? sc_FramebufferFetch : false;
constant bool sc_MotionVectorsPass [[function_constant(8)]];
constant bool sc_MotionVectorsPass_tmp = is_function_constant_defined(sc_MotionVectorsPass) ? sc_MotionVectorsPass : false;
constant bool sc_OutputBounds [[function_constant(9)]];
constant bool sc_OutputBounds_tmp = is_function_constant_defined(sc_OutputBounds) ? sc_OutputBounds : false;
constant bool sc_ProjectiveShadowsCaster [[function_constant(10)]];
constant bool sc_ProjectiveShadowsCaster_tmp = is_function_constant_defined(sc_ProjectiveShadowsCaster) ? sc_ProjectiveShadowsCaster : false;
constant bool sc_RenderAlphaToColor [[function_constant(11)]];
constant bool sc_RenderAlphaToColor_tmp = is_function_constant_defined(sc_RenderAlphaToColor) ? sc_RenderAlphaToColor : false;
constant bool sc_ScreenTextureHasSwappedViews [[function_constant(12)]];
constant bool sc_ScreenTextureHasSwappedViews_tmp = is_function_constant_defined(sc_ScreenTextureHasSwappedViews) ? sc_ScreenTextureHasSwappedViews : false;
constant bool sc_TAAEnabled [[function_constant(13)]];
constant bool sc_TAAEnabled_tmp = is_function_constant_defined(sc_TAAEnabled) ? sc_TAAEnabled : false;
constant bool sc_VertexBlendingUseNormals [[function_constant(14)]];
constant bool sc_VertexBlendingUseNormals_tmp = is_function_constant_defined(sc_VertexBlendingUseNormals) ? sc_VertexBlendingUseNormals : false;
constant bool sc_VertexBlending [[function_constant(15)]];
constant bool sc_VertexBlending_tmp = is_function_constant_defined(sc_VertexBlending) ? sc_VertexBlending : false;
constant bool sc_Voxelization [[function_constant(16)]];
constant bool sc_Voxelization_tmp = is_function_constant_defined(sc_Voxelization) ? sc_Voxelization : false;
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture [[function_constant(17)]];
constant int SC_SOFTWARE_WRAP_MODE_U_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_U_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_U_intensityTexture : -1;
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture [[function_constant(18)]];
constant int SC_SOFTWARE_WRAP_MODE_V_intensityTexture_tmp = is_function_constant_defined(SC_SOFTWARE_WRAP_MODE_V_intensityTexture) ? SC_SOFTWARE_WRAP_MODE_V_intensityTexture : -1;
constant int intensityTextureLayout [[function_constant(19)]];
constant int intensityTextureLayout_tmp = is_function_constant_defined(intensityTextureLayout) ? intensityTextureLayout : 0;
constant int sc_BlendMode [[function_constant(20)]];
constant int sc_BlendMode_tmp = is_function_constant_defined(sc_BlendMode) ? sc_BlendMode : 0;
constant int sc_DepthBufferMode [[function_constant(21)]];
constant int sc_DepthBufferMode_tmp = is_function_constant_defined(sc_DepthBufferMode) ? sc_DepthBufferMode : 0;
constant int sc_RenderingSpace [[function_constant(22)]];
constant int sc_RenderingSpace_tmp = is_function_constant_defined(sc_RenderingSpace) ? sc_RenderingSpace : -1;
constant int sc_ScreenTextureLayout [[function_constant(23)]];
constant int sc_ScreenTextureLayout_tmp = is_function_constant_defined(sc_ScreenTextureLayout) ? sc_ScreenTextureLayout : 0;
constant int sc_ShaderCacheConstant [[function_constant(24)]];
constant int sc_ShaderCacheConstant_tmp = is_function_constant_defined(sc_ShaderCacheConstant) ? sc_ShaderCacheConstant : 0;
constant int sc_SimulatedShadingRate [[function_constant(25)]];
constant int sc_SimulatedShadingRate_tmp = is_function_constant_defined(sc_SimulatedShadingRate) ? sc_SimulatedShadingRate : 0;
constant int sc_SkinBonesCount [[function_constant(26)]];
constant int sc_SkinBonesCount_tmp = is_function_constant_defined(sc_SkinBonesCount) ? sc_SkinBonesCount : 0;
constant int sc_SoftwareBlendMode [[function_constant(27)]];
constant int sc_SoftwareBlendMode_tmp = is_function_constant_defined(sc_SoftwareBlendMode) ? sc_SoftwareBlendMode : 0;
constant int sc_StereoRenderingMode [[function_constant(28)]];
constant int sc_StereoRenderingMode_tmp = is_function_constant_defined(sc_StereoRenderingMode) ? sc_StereoRenderingMode : 0;
constant int sc_StereoRendering_IsClipDistanceEnabled [[function_constant(29)]];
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
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float3 VertexTangent_WorldSpace;
float3 VertexNormal_WorldSpace;
float3 VertexBinormal_WorldSpace;
float3 SurfacePosition_ObjectSpaceBlendedAndSkinned;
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
struct userUniformsObj
{
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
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
float2 blockSize;
float aaPad;
float cornerRadius;
float edgeSoftness;
float phase;
float phaseDelay;
float2 bandDir;
float blockProj;
float spanInv;
float duty;
float bandWidth;
float waveBoost;
float emberBoost;
float emberFall;
float pulseMin;
float pulseMax;
float blockOpacity;
float waveReveal;
float4 baseColor;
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
struct ssPreviewInfo
{
float4 Color;
bool Saved;
};
struct sc_Set0
{
texture2d<float> intensityTexture [[id(0)]];
texture2d<float> sc_ScreenTexture [[id(12)]];
sampler intensityTextureSmpSC [[id(18)]];
sampler sc_ScreenTextureSmpSC [[id(23)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
constant sc_BonesUBO_obj* sc_BonesUBO [[id(6)]];
};
struct main_vert_out
{
float4 varPosAndMotion [[user(locn0)]];
float4 varNormalAndMotion [[user(locn1)]];
float4 varTangent [[user(locn2)]];
float4 varTex01 [[user(locn3)]];
float4 varScreenPos [[user(locn4)]];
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
vertex main_vert_out main_vert(main_vert_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],uint gl_InstanceIndex [[instance_id]])
{
main_vert_out out={};
float2 N0_blockSize=float2(0.0);
float N0_aaPad=0.0;
float3 N0_newPos=float3(0.0);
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
sc_Vertex_t param=l9_1;
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_2=param;
param=l9_2;
}
sc_Vertex_t l9_3=param;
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
param=l9_3;
sc_Vertex_t l9_52=param;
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
param=l9_52;
if (sc_RenderingSpace_tmp==3)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==4)
{
out.varPosAndMotion=float4(float3(0.0).x,float3(0.0).y,float3(0.0).z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
out.varPosAndMotion=float4(param.position.xyz.x,param.position.xyz.y,param.position.xyz.z,out.varPosAndMotion.w);
out.varNormalAndMotion=float4(param.normal.x,param.normal.y,param.normal.z,out.varNormalAndMotion.w);
out.varTangent=float4(param.tangent.x,param.tangent.y,param.tangent.z,out.varTangent.w);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
float3 l9_152=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*param.position).xyz;
out.varPosAndMotion=float4(l9_152.x,l9_152.y,l9_152.z,out.varPosAndMotion.w);
float3 l9_153=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param.normal;
out.varNormalAndMotion=float4(l9_153.x,l9_153.y,l9_153.z,out.varNormalAndMotion.w);
float3 l9_154=(*sc_set2.sc_DrawCallUBO).sc_NormalMatrix*param.tangent;
out.varTangent=float4(l9_154.x,l9_154.y,l9_154.z,out.varTangent.w);
}
}
}
}
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
param.texture0.x=1.0-param.texture0.x;
}
sc_Vertex_t v=param;
ssGlobals Globals;
Globals.gTimeElapsed=(*sc_set1.sc_CameraUBO).sc_Time.x;
Globals.gTimeDelta=(*sc_set1.sc_CameraUBO).sc_Time.y;
Globals.VertexTangent_WorldSpace=out.varTangent.xyz;
Globals.VertexNormal_WorldSpace=out.varNormalAndMotion.xyz;
Globals.VertexBinormal_WorldSpace=cross(Globals.VertexNormal_WorldSpace,Globals.VertexTangent_WorldSpace)*out.varTangent.w;
Globals.SurfacePosition_ObjectSpaceBlendedAndSkinned=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse*float4(out.varPosAndMotion.xyz,1.0)).xyz;
float3 WorldPosition=out.varPosAndMotion.xyz;
float3 WorldNormal=out.varNormalAndMotion.xyz;
float3 WorldTangent=out.varTangent.xyz;
float2 Output_N2=float2(0.0);
float2 param_1=(*sc_set2.UserUniforms).blockSize;
Output_N2=param_1;
float Output_N18=0.0;
float param_2=(*sc_set2.UserUniforms).aaPad;
Output_N18=param_2;
float3 newPos_N0=float3(0.0);
float2 param_3=Output_N2;
float param_4=Output_N18;
ssGlobals param_6=Globals;
ssGlobals tempGlobals=param_6;
float3 param_5=float3(0.0);
N0_blockSize=param_3;
N0_aaPad=param_4;
float3 l9_155=tempGlobals.SurfacePosition_ObjectSpaceBlendedAndSkinned;
float3 l9_156=l9_155;
N0_newPos=float3(l9_156.x*(N0_blockSize.x+(2.0*N0_aaPad)),l9_156.y*(N0_blockSize.y+(2.0*N0_aaPad)),0.0);
param_5=N0_newPos;
newPos_N0=param_5;
float3 VectorOut_N22=float3(0.0);
float3 param_7=newPos_N0;
float4x4 l9_157=float4x4(float4(1.0,0.0,0.0,0.0),float4(0.0,1.0,0.0,0.0),float4(0.0,0.0,1.0,0.0),float4(0.0,0.0,0.0,1.0));
l9_157=(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix*l9_157;
float3 param_8=(l9_157*float4(param_7,1.0)).xyz;
VectorOut_N22=param_8;
WorldPosition=VectorOut_N22;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
{
WorldPosition=out.varPosAndMotion.xyz;
WorldNormal=out.varNormalAndMotion.xyz;
WorldTangent=out.varTangent.xyz;
}
sc_Vertex_t param_9=v;
float3 param_10=WorldPosition;
float3 param_11=WorldNormal;
float3 param_12=WorldTangent;
float4 param_13=v.position;
out.varPosAndMotion=float4(param_10.x,param_10.y,param_10.z,out.varPosAndMotion.w);
float3 l9_158=normalize(param_11);
out.varNormalAndMotion=float4(l9_158.x,l9_158.y,l9_158.z,out.varNormalAndMotion.w);
float3 l9_159=normalize(param_12);
out.varTangent=float4(l9_159.x,l9_159.y,l9_159.z,out.varTangent.w);
out.varTangent.w=in.tangent.w;
float4 l9_160=float4(0.0);
if (sc_RenderingSpace_tmp==3)
{
l9_160=param_13;
}
else
{
if (sc_RenderingSpace_tmp==4)
{
int l9_161=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_161=0;
}
else
{
l9_161=gl_InstanceIndex%2;
}
int l9_162=l9_161;
l9_160=(((*sc_set1.sc_CameraUBO).sc_ViewMatrixArray[l9_162]*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrix)*param_9.position)*float4(1.0/(*sc_set1.sc_CameraUBO).sc_Camera.aspect,1.0,1.0,1.0);
}
else
{
if (sc_RenderingSpace_tmp==2)
{
int l9_163=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_163=0;
}
else
{
l9_163=gl_InstanceIndex%2;
}
int l9_164=l9_163;
l9_160=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_164]*float4(out.varPosAndMotion.xyz,1.0);
}
else
{
if (sc_RenderingSpace_tmp==1)
{
int l9_165=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_165=0;
}
else
{
l9_165=gl_InstanceIndex%2;
}
int l9_166=l9_165;
l9_160=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_166]*float4(out.varPosAndMotion.xyz,1.0);
}
}
}
}
out.varTex01=float4(param_9.texture0,param_9.texture1);
float4 l9_167=l9_160;
if (sc_DepthBufferMode_tmp==1)
{
int l9_168=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_168=0;
}
else
{
l9_168=gl_InstanceIndex%2;
}
int l9_169=l9_168;
if ((*sc_set1.sc_CameraUBO).sc_ProjectionMatrixArray[l9_169][2].w!=0.0)
{
float l9_170=2.0/log2((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.y+1.0);
l9_167.z=((log2(fast::max((*sc_set1.sc_CameraUBO).sc_Camera.clipPlanes.x,1.0+l9_167.w))*l9_170)-1.0)*l9_167.w;
}
}
float4 l9_171=l9_167;
l9_160=l9_171;
float4 l9_172=l9_160;
if ((int(sc_TAAEnabled_tmp)!=0))
{
float2 l9_173=l9_172.xy+((*sc_set2.UserUniforms).sc_TAAJitterOffset*l9_172.w);
l9_172=float4(l9_173.x,l9_173.y,l9_172.z,l9_172.w);
}
float4 l9_174=l9_172;
l9_160=l9_174;
float4 l9_175=l9_160;
sc_SetClipPosition(l9_175,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
if ((int(sc_Voxelization_tmp)!=0))
{
sc_Vertex_t l9_176=param_9;
sc_Vertex_t l9_177=l9_176;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_178=l9_177;
float3 l9_179=in.blendShape0Pos;
float3 l9_180=in.blendShape0Normal;
float l9_181=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_182=l9_178;
float3 l9_183=l9_179;
float l9_184=l9_181;
float3 l9_185=l9_182.position.xyz+(l9_183*l9_184);
l9_182.position=float4(l9_185.x,l9_185.y,l9_185.z,l9_182.position.w);
l9_178=l9_182;
l9_178.normal+=(l9_180*l9_181);
l9_177=l9_178;
sc_Vertex_t l9_186=l9_177;
float3 l9_187=in.blendShape1Pos;
float3 l9_188=in.blendShape1Normal;
float l9_189=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_190=l9_186;
float3 l9_191=l9_187;
float l9_192=l9_189;
float3 l9_193=l9_190.position.xyz+(l9_191*l9_192);
l9_190.position=float4(l9_193.x,l9_193.y,l9_193.z,l9_190.position.w);
l9_186=l9_190;
l9_186.normal+=(l9_188*l9_189);
l9_177=l9_186;
sc_Vertex_t l9_194=l9_177;
float3 l9_195=in.blendShape2Pos;
float3 l9_196=in.blendShape2Normal;
float l9_197=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_198=l9_194;
float3 l9_199=l9_195;
float l9_200=l9_197;
float3 l9_201=l9_198.position.xyz+(l9_199*l9_200);
l9_198.position=float4(l9_201.x,l9_201.y,l9_201.z,l9_198.position.w);
l9_194=l9_198;
l9_194.normal+=(l9_196*l9_197);
l9_177=l9_194;
}
else
{
sc_Vertex_t l9_202=l9_177;
float3 l9_203=in.blendShape0Pos;
float l9_204=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_205=l9_202.position.xyz+(l9_203*l9_204);
l9_202.position=float4(l9_205.x,l9_205.y,l9_205.z,l9_202.position.w);
l9_177=l9_202;
sc_Vertex_t l9_206=l9_177;
float3 l9_207=in.blendShape1Pos;
float l9_208=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_209=l9_206.position.xyz+(l9_207*l9_208);
l9_206.position=float4(l9_209.x,l9_209.y,l9_209.z,l9_206.position.w);
l9_177=l9_206;
sc_Vertex_t l9_210=l9_177;
float3 l9_211=in.blendShape2Pos;
float l9_212=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_213=l9_210.position.xyz+(l9_211*l9_212);
l9_210.position=float4(l9_213.x,l9_213.y,l9_213.z,l9_210.position.w);
l9_177=l9_210;
sc_Vertex_t l9_214=l9_177;
float3 l9_215=in.blendShape3Pos;
float l9_216=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_217=l9_214.position.xyz+(l9_215*l9_216);
l9_214.position=float4(l9_217.x,l9_217.y,l9_217.z,l9_214.position.w);
l9_177=l9_214;
sc_Vertex_t l9_218=l9_177;
float3 l9_219=in.blendShape4Pos;
float l9_220=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_221=l9_218.position.xyz+(l9_219*l9_220);
l9_218.position=float4(l9_221.x,l9_221.y,l9_221.z,l9_218.position.w);
l9_177=l9_218;
sc_Vertex_t l9_222=l9_177;
float3 l9_223=in.blendShape5Pos;
float l9_224=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_225=l9_222.position.xyz+(l9_223*l9_224);
l9_222.position=float4(l9_225.x,l9_225.y,l9_225.z,l9_222.position.w);
l9_177=l9_222;
}
}
l9_176=l9_177;
sc_Vertex_t l9_226=l9_176;
float4 l9_227=l9_226.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_228=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_228=float4(1.0,fract(in.boneData.yzw));
l9_228.x-=dot(l9_228.yzw,float3(1.0));
}
float4 l9_229=l9_228;
float4 l9_230=l9_229;
int l9_231=int(in.boneData.x);
int l9_232=int(in.boneData.y);
int l9_233=int(in.boneData.z);
int l9_234=int(in.boneData.w);
int l9_235=l9_231;
float4 l9_236=l9_227;
float3 l9_237=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_238=l9_235;
float4 l9_239=(*sc_set2.sc_BonesUBO).sc_Bones[l9_238].boneMatrix[0];
float4 l9_240=(*sc_set2.sc_BonesUBO).sc_Bones[l9_238].boneMatrix[1];
float4 l9_241=(*sc_set2.sc_BonesUBO).sc_Bones[l9_238].boneMatrix[2];
float4 l9_242[3];
l9_242[0]=l9_239;
l9_242[1]=l9_240;
l9_242[2]=l9_241;
l9_237=float3(dot(l9_236,l9_242[0]),dot(l9_236,l9_242[1]),dot(l9_236,l9_242[2]));
}
else
{
l9_237=l9_236.xyz;
}
float3 l9_243=l9_237;
float3 l9_244=l9_243;
float l9_245=l9_230.x;
int l9_246=l9_232;
float4 l9_247=l9_227;
float3 l9_248=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_249=l9_246;
float4 l9_250=(*sc_set2.sc_BonesUBO).sc_Bones[l9_249].boneMatrix[0];
float4 l9_251=(*sc_set2.sc_BonesUBO).sc_Bones[l9_249].boneMatrix[1];
float4 l9_252=(*sc_set2.sc_BonesUBO).sc_Bones[l9_249].boneMatrix[2];
float4 l9_253[3];
l9_253[0]=l9_250;
l9_253[1]=l9_251;
l9_253[2]=l9_252;
l9_248=float3(dot(l9_247,l9_253[0]),dot(l9_247,l9_253[1]),dot(l9_247,l9_253[2]));
}
else
{
l9_248=l9_247.xyz;
}
float3 l9_254=l9_248;
float3 l9_255=l9_254;
float l9_256=l9_230.y;
int l9_257=l9_233;
float4 l9_258=l9_227;
float3 l9_259=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_260=l9_257;
float4 l9_261=(*sc_set2.sc_BonesUBO).sc_Bones[l9_260].boneMatrix[0];
float4 l9_262=(*sc_set2.sc_BonesUBO).sc_Bones[l9_260].boneMatrix[1];
float4 l9_263=(*sc_set2.sc_BonesUBO).sc_Bones[l9_260].boneMatrix[2];
float4 l9_264[3];
l9_264[0]=l9_261;
l9_264[1]=l9_262;
l9_264[2]=l9_263;
l9_259=float3(dot(l9_258,l9_264[0]),dot(l9_258,l9_264[1]),dot(l9_258,l9_264[2]));
}
else
{
l9_259=l9_258.xyz;
}
float3 l9_265=l9_259;
float3 l9_266=l9_265;
float l9_267=l9_230.z;
int l9_268=l9_234;
float4 l9_269=l9_227;
float3 l9_270=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_271=l9_268;
float4 l9_272=(*sc_set2.sc_BonesUBO).sc_Bones[l9_271].boneMatrix[0];
float4 l9_273=(*sc_set2.sc_BonesUBO).sc_Bones[l9_271].boneMatrix[1];
float4 l9_274=(*sc_set2.sc_BonesUBO).sc_Bones[l9_271].boneMatrix[2];
float4 l9_275[3];
l9_275[0]=l9_272;
l9_275[1]=l9_273;
l9_275[2]=l9_274;
l9_270=float3(dot(l9_269,l9_275[0]),dot(l9_269,l9_275[1]),dot(l9_269,l9_275[2]));
}
else
{
l9_270=l9_269.xyz;
}
float3 l9_276=l9_270;
float3 l9_277=(((l9_244*l9_245)+(l9_255*l9_256))+(l9_266*l9_267))+(l9_276*l9_230.w);
l9_227=float4(l9_277.x,l9_277.y,l9_277.z,l9_227.w);
}
l9_226.position=l9_227;
float3 l9_278=l9_226.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_279=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_279=float4(1.0,fract(in.boneData.yzw));
l9_279.x-=dot(l9_279.yzw,float3(1.0));
}
float4 l9_280=l9_279;
float4 l9_281=l9_280;
int l9_282=int(in.boneData.x);
int l9_283=int(in.boneData.y);
int l9_284=int(in.boneData.z);
int l9_285=int(in.boneData.w);
int l9_286=l9_282;
float3x3 l9_287=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_286].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_286].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_286].normalMatrix[2].xyz));
float3x3 l9_288=l9_287;
float3x3 l9_289=l9_288;
int l9_290=l9_283;
float3x3 l9_291=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_290].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_290].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_290].normalMatrix[2].xyz));
float3x3 l9_292=l9_291;
float3x3 l9_293=l9_292;
int l9_294=l9_284;
float3x3 l9_295=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_294].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_294].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_294].normalMatrix[2].xyz));
float3x3 l9_296=l9_295;
float3x3 l9_297=l9_296;
int l9_298=l9_285;
float3x3 l9_299=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_298].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_298].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_298].normalMatrix[2].xyz));
float3x3 l9_300=l9_299;
float3x3 l9_301=l9_300;
l9_278=((((l9_289*l9_278)*l9_281.x)+((l9_293*l9_278)*l9_281.y))+((l9_297*l9_278)*l9_281.z))+((l9_301*l9_278)*l9_281.w);
}
l9_226.normal=l9_278;
float3 l9_302=l9_226.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_303=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_303=float4(1.0,fract(in.boneData.yzw));
l9_303.x-=dot(l9_303.yzw,float3(1.0));
}
float4 l9_304=l9_303;
float4 l9_305=l9_304;
int l9_306=int(in.boneData.x);
int l9_307=int(in.boneData.y);
int l9_308=int(in.boneData.z);
int l9_309=int(in.boneData.w);
int l9_310=l9_306;
float3x3 l9_311=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_310].normalMatrix[2].xyz));
float3x3 l9_312=l9_311;
float3x3 l9_313=l9_312;
int l9_314=l9_307;
float3x3 l9_315=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_314].normalMatrix[2].xyz));
float3x3 l9_316=l9_315;
float3x3 l9_317=l9_316;
int l9_318=l9_308;
float3x3 l9_319=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_318].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_318].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_318].normalMatrix[2].xyz));
float3x3 l9_320=l9_319;
float3x3 l9_321=l9_320;
int l9_322=l9_309;
float3x3 l9_323=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_322].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_322].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_322].normalMatrix[2].xyz));
float3x3 l9_324=l9_323;
float3x3 l9_325=l9_324;
l9_302=((((l9_313*l9_302)*l9_305.x)+((l9_317*l9_302)*l9_305.y))+((l9_321*l9_302)*l9_305.z))+((l9_325*l9_302)*l9_305.w);
}
l9_226.tangent=l9_302;
l9_176=l9_226;
float l9_326=(*sc_set2.UserUniforms).voxelization_params_0.y;
float l9_327=(*sc_set2.UserUniforms).voxelization_params_0.z;
float l9_328=(*sc_set2.UserUniforms).voxelization_params_0.w;
float l9_329=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_330=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_331=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_332=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_333=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_334=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float3 l9_335=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float l9_336=l9_326/l9_327;
int l9_337=sc_GetLocalInstanceID(gl_InstanceIndex);
l9_176.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_176.position;
float3 l9_338=l9_176.position.xyz;
float3 l9_339=float3(float(l9_337%int(l9_328))*l9_326,float(l9_337/int(l9_328))*l9_326,(float(l9_337)*l9_336)+l9_333);
float3 l9_340=l9_338+l9_339;
float4 l9_341=float4(l9_340-l9_335,1.0);
float l9_342=l9_329;
float l9_343=l9_330;
float l9_344=l9_331;
float l9_345=l9_332;
float l9_346=l9_333;
float l9_347=l9_334;
float4x4 l9_348=float4x4(float4(2.0/(l9_343-l9_342),0.0,0.0,(-(l9_343+l9_342))/(l9_343-l9_342)),float4(0.0,2.0/(l9_345-l9_344),0.0,(-(l9_345+l9_344))/(l9_345-l9_344)),float4(0.0,0.0,(-2.0)/(l9_347-l9_346),(-(l9_347+l9_346))/(l9_347-l9_346)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_349=l9_348;
float4 l9_350=l9_349*l9_341;
l9_350.w=1.0;
out.varScreenPos=l9_350;
float4 l9_351=l9_350*1.0;
sc_SetClipPosition(l9_351,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_9=l9_176;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
sc_Vertex_t l9_352=param_9;
sc_Vertex_t l9_353=l9_352;
if ((int(sc_VertexBlending_tmp)!=0))
{
if ((int(sc_VertexBlendingUseNormals_tmp)!=0))
{
sc_Vertex_t l9_354=l9_353;
float3 l9_355=in.blendShape0Pos;
float3 l9_356=in.blendShape0Normal;
float l9_357=(*sc_set2.sc_DrawCallUBO).weights0.x;
sc_Vertex_t l9_358=l9_354;
float3 l9_359=l9_355;
float l9_360=l9_357;
float3 l9_361=l9_358.position.xyz+(l9_359*l9_360);
l9_358.position=float4(l9_361.x,l9_361.y,l9_361.z,l9_358.position.w);
l9_354=l9_358;
l9_354.normal+=(l9_356*l9_357);
l9_353=l9_354;
sc_Vertex_t l9_362=l9_353;
float3 l9_363=in.blendShape1Pos;
float3 l9_364=in.blendShape1Normal;
float l9_365=(*sc_set2.sc_DrawCallUBO).weights0.y;
sc_Vertex_t l9_366=l9_362;
float3 l9_367=l9_363;
float l9_368=l9_365;
float3 l9_369=l9_366.position.xyz+(l9_367*l9_368);
l9_366.position=float4(l9_369.x,l9_369.y,l9_369.z,l9_366.position.w);
l9_362=l9_366;
l9_362.normal+=(l9_364*l9_365);
l9_353=l9_362;
sc_Vertex_t l9_370=l9_353;
float3 l9_371=in.blendShape2Pos;
float3 l9_372=in.blendShape2Normal;
float l9_373=(*sc_set2.sc_DrawCallUBO).weights0.z;
sc_Vertex_t l9_374=l9_370;
float3 l9_375=l9_371;
float l9_376=l9_373;
float3 l9_377=l9_374.position.xyz+(l9_375*l9_376);
l9_374.position=float4(l9_377.x,l9_377.y,l9_377.z,l9_374.position.w);
l9_370=l9_374;
l9_370.normal+=(l9_372*l9_373);
l9_353=l9_370;
}
else
{
sc_Vertex_t l9_378=l9_353;
float3 l9_379=in.blendShape0Pos;
float l9_380=(*sc_set2.sc_DrawCallUBO).weights0.x;
float3 l9_381=l9_378.position.xyz+(l9_379*l9_380);
l9_378.position=float4(l9_381.x,l9_381.y,l9_381.z,l9_378.position.w);
l9_353=l9_378;
sc_Vertex_t l9_382=l9_353;
float3 l9_383=in.blendShape1Pos;
float l9_384=(*sc_set2.sc_DrawCallUBO).weights0.y;
float3 l9_385=l9_382.position.xyz+(l9_383*l9_384);
l9_382.position=float4(l9_385.x,l9_385.y,l9_385.z,l9_382.position.w);
l9_353=l9_382;
sc_Vertex_t l9_386=l9_353;
float3 l9_387=in.blendShape2Pos;
float l9_388=(*sc_set2.sc_DrawCallUBO).weights0.z;
float3 l9_389=l9_386.position.xyz+(l9_387*l9_388);
l9_386.position=float4(l9_389.x,l9_389.y,l9_389.z,l9_386.position.w);
l9_353=l9_386;
sc_Vertex_t l9_390=l9_353;
float3 l9_391=in.blendShape3Pos;
float l9_392=(*sc_set2.sc_DrawCallUBO).weights0.w;
float3 l9_393=l9_390.position.xyz+(l9_391*l9_392);
l9_390.position=float4(l9_393.x,l9_393.y,l9_393.z,l9_390.position.w);
l9_353=l9_390;
sc_Vertex_t l9_394=l9_353;
float3 l9_395=in.blendShape4Pos;
float l9_396=(*sc_set2.sc_DrawCallUBO).weights1.x;
float3 l9_397=l9_394.position.xyz+(l9_395*l9_396);
l9_394.position=float4(l9_397.x,l9_397.y,l9_397.z,l9_394.position.w);
l9_353=l9_394;
sc_Vertex_t l9_398=l9_353;
float3 l9_399=in.blendShape5Pos;
float l9_400=(*sc_set2.sc_DrawCallUBO).weights1.y;
float3 l9_401=l9_398.position.xyz+(l9_399*l9_400);
l9_398.position=float4(l9_401.x,l9_401.y,l9_401.z,l9_398.position.w);
l9_353=l9_398;
}
}
l9_352=l9_353;
sc_Vertex_t l9_402=l9_352;
float4 l9_403=l9_402.position;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_404=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_404=float4(1.0,fract(in.boneData.yzw));
l9_404.x-=dot(l9_404.yzw,float3(1.0));
}
float4 l9_405=l9_404;
float4 l9_406=l9_405;
int l9_407=int(in.boneData.x);
int l9_408=int(in.boneData.y);
int l9_409=int(in.boneData.z);
int l9_410=int(in.boneData.w);
int l9_411=l9_407;
float4 l9_412=l9_403;
float3 l9_413=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_414=l9_411;
float4 l9_415=(*sc_set2.sc_BonesUBO).sc_Bones[l9_414].boneMatrix[0];
float4 l9_416=(*sc_set2.sc_BonesUBO).sc_Bones[l9_414].boneMatrix[1];
float4 l9_417=(*sc_set2.sc_BonesUBO).sc_Bones[l9_414].boneMatrix[2];
float4 l9_418[3];
l9_418[0]=l9_415;
l9_418[1]=l9_416;
l9_418[2]=l9_417;
l9_413=float3(dot(l9_412,l9_418[0]),dot(l9_412,l9_418[1]),dot(l9_412,l9_418[2]));
}
else
{
l9_413=l9_412.xyz;
}
float3 l9_419=l9_413;
float3 l9_420=l9_419;
float l9_421=l9_406.x;
int l9_422=l9_408;
float4 l9_423=l9_403;
float3 l9_424=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_425=l9_422;
float4 l9_426=(*sc_set2.sc_BonesUBO).sc_Bones[l9_425].boneMatrix[0];
float4 l9_427=(*sc_set2.sc_BonesUBO).sc_Bones[l9_425].boneMatrix[1];
float4 l9_428=(*sc_set2.sc_BonesUBO).sc_Bones[l9_425].boneMatrix[2];
float4 l9_429[3];
l9_429[0]=l9_426;
l9_429[1]=l9_427;
l9_429[2]=l9_428;
l9_424=float3(dot(l9_423,l9_429[0]),dot(l9_423,l9_429[1]),dot(l9_423,l9_429[2]));
}
else
{
l9_424=l9_423.xyz;
}
float3 l9_430=l9_424;
float3 l9_431=l9_430;
float l9_432=l9_406.y;
int l9_433=l9_409;
float4 l9_434=l9_403;
float3 l9_435=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_436=l9_433;
float4 l9_437=(*sc_set2.sc_BonesUBO).sc_Bones[l9_436].boneMatrix[0];
float4 l9_438=(*sc_set2.sc_BonesUBO).sc_Bones[l9_436].boneMatrix[1];
float4 l9_439=(*sc_set2.sc_BonesUBO).sc_Bones[l9_436].boneMatrix[2];
float4 l9_440[3];
l9_440[0]=l9_437;
l9_440[1]=l9_438;
l9_440[2]=l9_439;
l9_435=float3(dot(l9_434,l9_440[0]),dot(l9_434,l9_440[1]),dot(l9_434,l9_440[2]));
}
else
{
l9_435=l9_434.xyz;
}
float3 l9_441=l9_435;
float3 l9_442=l9_441;
float l9_443=l9_406.z;
int l9_444=l9_410;
float4 l9_445=l9_403;
float3 l9_446=float3(0.0);
if (sc_SkinBonesCount_tmp>0)
{
int l9_447=l9_444;
float4 l9_448=(*sc_set2.sc_BonesUBO).sc_Bones[l9_447].boneMatrix[0];
float4 l9_449=(*sc_set2.sc_BonesUBO).sc_Bones[l9_447].boneMatrix[1];
float4 l9_450=(*sc_set2.sc_BonesUBO).sc_Bones[l9_447].boneMatrix[2];
float4 l9_451[3];
l9_451[0]=l9_448;
l9_451[1]=l9_449;
l9_451[2]=l9_450;
l9_446=float3(dot(l9_445,l9_451[0]),dot(l9_445,l9_451[1]),dot(l9_445,l9_451[2]));
}
else
{
l9_446=l9_445.xyz;
}
float3 l9_452=l9_446;
float3 l9_453=(((l9_420*l9_421)+(l9_431*l9_432))+(l9_442*l9_443))+(l9_452*l9_406.w);
l9_403=float4(l9_453.x,l9_453.y,l9_453.z,l9_403.w);
}
l9_402.position=l9_403;
float3 l9_454=l9_402.normal;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_455=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_455=float4(1.0,fract(in.boneData.yzw));
l9_455.x-=dot(l9_455.yzw,float3(1.0));
}
float4 l9_456=l9_455;
float4 l9_457=l9_456;
int l9_458=int(in.boneData.x);
int l9_459=int(in.boneData.y);
int l9_460=int(in.boneData.z);
int l9_461=int(in.boneData.w);
int l9_462=l9_458;
float3x3 l9_463=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_462].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_462].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_462].normalMatrix[2].xyz));
float3x3 l9_464=l9_463;
float3x3 l9_465=l9_464;
int l9_466=l9_459;
float3x3 l9_467=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_466].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_466].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_466].normalMatrix[2].xyz));
float3x3 l9_468=l9_467;
float3x3 l9_469=l9_468;
int l9_470=l9_460;
float3x3 l9_471=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_470].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_470].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_470].normalMatrix[2].xyz));
float3x3 l9_472=l9_471;
float3x3 l9_473=l9_472;
int l9_474=l9_461;
float3x3 l9_475=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_474].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_474].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_474].normalMatrix[2].xyz));
float3x3 l9_476=l9_475;
float3x3 l9_477=l9_476;
l9_454=((((l9_465*l9_454)*l9_457.x)+((l9_469*l9_454)*l9_457.y))+((l9_473*l9_454)*l9_457.z))+((l9_477*l9_454)*l9_457.w);
}
l9_402.normal=l9_454;
float3 l9_478=l9_402.tangent;
if (sc_SkinBonesCount_tmp>0)
{
float4 l9_479=float4(0.0);
if (sc_SkinBonesCount_tmp>0)
{
l9_479=float4(1.0,fract(in.boneData.yzw));
l9_479.x-=dot(l9_479.yzw,float3(1.0));
}
float4 l9_480=l9_479;
float4 l9_481=l9_480;
int l9_482=int(in.boneData.x);
int l9_483=int(in.boneData.y);
int l9_484=int(in.boneData.z);
int l9_485=int(in.boneData.w);
int l9_486=l9_482;
float3x3 l9_487=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_486].normalMatrix[2].xyz));
float3x3 l9_488=l9_487;
float3x3 l9_489=l9_488;
int l9_490=l9_483;
float3x3 l9_491=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_490].normalMatrix[2].xyz));
float3x3 l9_492=l9_491;
float3x3 l9_493=l9_492;
int l9_494=l9_484;
float3x3 l9_495=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_494].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_494].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_494].normalMatrix[2].xyz));
float3x3 l9_496=l9_495;
float3x3 l9_497=l9_496;
int l9_498=l9_485;
float3x3 l9_499=float3x3(float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_498].normalMatrix[0].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_498].normalMatrix[1].xyz),float3((*sc_set2.sc_BonesUBO).sc_Bones[l9_498].normalMatrix[2].xyz));
float3x3 l9_500=l9_499;
float3x3 l9_501=l9_500;
l9_478=((((l9_489*l9_478)*l9_481.x)+((l9_493*l9_478)*l9_481.y))+((l9_497*l9_478)*l9_481.z))+((l9_501*l9_478)*l9_481.w);
}
l9_402.tangent=l9_478;
l9_352=l9_402;
float3 l9_502=(*sc_set2.UserUniforms).voxelization_params_camera_pos;
float2 l9_503=((l9_352.position.xy/float2(l9_352.position.w))*0.5)+float2(0.5);
out.varTex01=float4(l9_503.x,l9_503.y,out.varTex01.z,out.varTex01.w);
l9_352.position=(*sc_set2.UserUniforms).sc_ModelMatrixVoxelization*l9_352.position;
float3 l9_504=l9_352.position.xyz-l9_502;
l9_352.position=float4(l9_504.x,l9_504.y,l9_504.z,l9_352.position.w);
out.varPosAndMotion=float4(l9_352.position.xyz.x,l9_352.position.xyz.y,l9_352.position.xyz.z,out.varPosAndMotion.w);
float3 l9_505=normalize(l9_352.normal);
out.varNormalAndMotion=float4(l9_505.x,l9_505.y,l9_505.z,out.varNormalAndMotion.w);
float l9_506=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.x;
float l9_507=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.y;
float l9_508=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.z;
float l9_509=(*sc_set2.UserUniforms).voxelization_params_frustum_lrbt.w;
float l9_510=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.x;
float l9_511=(*sc_set2.UserUniforms).voxelization_params_frustum_nf.y;
float l9_512=l9_506;
float l9_513=l9_507;
float l9_514=l9_508;
float l9_515=l9_509;
float l9_516=l9_510;
float l9_517=l9_511;
float4x4 l9_518=float4x4(float4(2.0/(l9_513-l9_512),0.0,0.0,(-(l9_513+l9_512))/(l9_513-l9_512)),float4(0.0,2.0/(l9_515-l9_514),0.0,(-(l9_515+l9_514))/(l9_515-l9_514)),float4(0.0,0.0,(-2.0)/(l9_517-l9_516),(-(l9_517+l9_516))/(l9_517-l9_516)),float4(0.0,0.0,0.0,1.0));
float4x4 l9_519=l9_518;
float4 l9_520=float4(0.0);
float3 l9_521=(l9_519*l9_352.position).xyz;
l9_520=float4(l9_521.x,l9_521.y,l9_521.z,l9_520.w);
l9_520.w=1.0;
out.varScreenPos=l9_520;
float4 l9_522=l9_520*1.0;
float4 l9_523=l9_522;
sc_SetClipPosition(l9_523,gl_InstanceIndex,out.gl_Position,(*sc_set2.sc_DrawCallUBO),(*sc_set1.sc_CameraUBO),out.varClipDistance,out.varStereoViewID);
param_9=l9_352;
}
}
v=param_9;
float3 param_14=out.varPosAndMotion.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
float4 l9_524=((*sc_set2.UserUniforms).sc_PrevFrameModelMatrix*(*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse)*float4(param_14,1.0);
float3 l9_525=param_14;
float3 l9_526=l9_524.xyz;
if ((int(sc_MotionVectorsPass_tmp)!=0))
{
int l9_527=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_527=0;
}
else
{
l9_527=gl_InstanceIndex%2;
}
int l9_528=l9_527;
float4 l9_529=(*sc_set1.sc_CameraUBO).sc_ViewProjectionMatrixArray[l9_528]*float4(l9_525,1.0);
float2 l9_530=l9_529.xy/float2(l9_529.w);
l9_529=float4(l9_530.x,l9_530.y,l9_529.z,l9_529.w);
int l9_531=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_531=0;
}
else
{
l9_531=gl_InstanceIndex%2;
}
int l9_532=l9_531;
float4 l9_533=(*sc_set1.sc_CameraUBO).sc_PrevFrameViewProjectionMatrixArray[l9_532]*float4(l9_526,1.0);
float2 l9_534=l9_533.xy/float2(l9_533.w);
l9_533=float4(l9_534.x,l9_534.y,l9_533.z,l9_533.w);
float2 l9_535=(l9_529.xy-l9_533.xy)*0.5;
out.varPosAndMotion.w=l9_535.x;
out.varNormalAndMotion.w=l9_535.y;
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
struct ssGlobals
{
float gTimeElapsed;
float gTimeDelta;
float gTimeElapsedShifted;
float3 SurfacePosition_ObjectSpaceBlendedAndSkinned;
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
struct userUniformsObj
{
float2 sc_TAAJitterOffset;
float4x4 sc_PrevFrameModelMatrix;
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
float2 blockSize;
float aaPad;
float cornerRadius;
float edgeSoftness;
float phase;
float phaseDelay;
float2 bandDir;
float blockProj;
float spanInv;
float duty;
float bandWidth;
float waveBoost;
float emberBoost;
float emberFall;
float pulseMin;
float pulseMax;
float blockOpacity;
float waveReveal;
float4 baseColor;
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
texture2d<float> intensityTexture [[id(0)]];
texture2d<float> sc_ScreenTexture [[id(12)]];
sampler intensityTextureSmpSC [[id(18)]];
sampler sc_ScreenTextureSmpSC [[id(23)]];
};
struct sc_Set1
{
constant sc_CameraUBO_obj* sc_CameraUBO [[id(1)]];
};
struct sc_Set2
{
constant userUniformsObj* UserUniforms [[id(0)]];
constant sc_DrawCallUBO_obj* sc_DrawCallUBO [[id(3)]];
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
float4 varScreenPos [[user(locn4)]];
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
fragment main_frag_out main_frag(main_frag_in in [[stage_in]],constant sc_Set0& sc_set0 [[buffer(0)]],constant sc_Set1& sc_set1 [[buffer(1)]],constant sc_Set2& sc_set2 [[buffer(2)]],float4 gl_FragCoord [[position]])
{
main_frag_out out={};
float2 N1_blockSize=float2(0.0);
float N1_cornerRadius=0.0;
float N1_edgeSoftness=0.0;
float N1_phase=0.0;
float N1_phaseDelay=0.0;
float2 N1_bandDir=float2(0.0);
float N1_blockProj=0.0;
float N1_spanInv=0.0;
float N1_duty=0.0;
float N1_bandWidth=0.0;
float N1_waveBoost=0.0;
float N1_emberBoost=0.0;
float N1_emberFall=0.0;
float N1_pulseMin=0.0;
float N1_pulseMax=0.0;
float N1_blockOpacity=0.0;
float N1_waveReveal=0.0;
float4 N1_baseColor=float4(0.0);
float4 N1_FinalColor=float4(0.0);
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
Globals.SurfacePosition_ObjectSpaceBlendedAndSkinned=((*sc_set2.sc_DrawCallUBO).sc_ModelMatrixInverse*float4(in.varPosAndMotion.xyz,1.0)).xyz;
float2 Output_N2=float2(0.0);
float2 param=(*sc_set2.UserUniforms).blockSize;
Output_N2=param;
float Output_N3=0.0;
float param_1=(*sc_set2.UserUniforms).cornerRadius;
Output_N3=param_1;
float Output_N4=0.0;
float param_2=(*sc_set2.UserUniforms).edgeSoftness;
Output_N4=param_2;
float Output_N5=0.0;
float param_3=(*sc_set2.UserUniforms).phase;
Output_N5=param_3;
float Output_N6=0.0;
float param_4=(*sc_set2.UserUniforms).phaseDelay;
Output_N6=param_4;
float2 Output_N7=float2(0.0);
float2 param_5=(*sc_set2.UserUniforms).bandDir;
Output_N7=param_5;
float Output_N8=0.0;
float param_6=(*sc_set2.UserUniforms).blockProj;
Output_N8=param_6;
float Output_N9=0.0;
float param_7=(*sc_set2.UserUniforms).spanInv;
Output_N9=param_7;
float Output_N10=0.0;
float param_8=(*sc_set2.UserUniforms).duty;
Output_N10=param_8;
float Output_N11=0.0;
float param_9=(*sc_set2.UserUniforms).bandWidth;
Output_N11=param_9;
float Output_N12=0.0;
float param_10=(*sc_set2.UserUniforms).waveBoost;
Output_N12=param_10;
float Output_N13=0.0;
float param_11=(*sc_set2.UserUniforms).emberBoost;
Output_N13=param_11;
float Output_N14=0.0;
float param_12=(*sc_set2.UserUniforms).emberFall;
Output_N14=param_12;
float Output_N15=0.0;
float param_13=(*sc_set2.UserUniforms).pulseMin;
Output_N15=param_13;
float Output_N16=0.0;
float param_14=(*sc_set2.UserUniforms).pulseMax;
Output_N16=param_14;
float Output_N17=0.0;
float param_15=(*sc_set2.UserUniforms).blockOpacity;
Output_N17=param_15;
float Output_N23=0.0;
float param_16=(*sc_set2.UserUniforms).waveReveal;
Output_N23=param_16;
float4 Output_N19=float4(0.0);
float4 param_17=(*sc_set2.UserUniforms).baseColor;
Output_N19=param_17;
float4 FinalColor_N1=float4(0.0);
float2 param_18=Output_N2;
float param_19=Output_N3;
float param_20=Output_N4;
float param_21=Output_N5;
float param_22=Output_N6;
float2 param_23=Output_N7;
float param_24=Output_N8;
float param_25=Output_N9;
float param_26=Output_N10;
float param_27=Output_N11;
float param_28=Output_N12;
float param_29=Output_N13;
float param_30=Output_N14;
float param_31=Output_N15;
float param_32=Output_N16;
float param_33=Output_N17;
float param_34=Output_N23;
float4 param_35=Output_N19;
ssGlobals param_37=Globals;
ssGlobals tempGlobals=param_37;
float4 param_36=float4(0.0);
N1_blockSize=param_18;
N1_cornerRadius=param_19;
N1_edgeSoftness=param_20;
N1_phase=param_21;
N1_phaseDelay=param_22;
N1_bandDir=param_23;
N1_blockProj=param_24;
N1_spanInv=param_25;
N1_duty=param_26;
N1_bandWidth=param_27;
N1_waveBoost=param_28;
N1_emberBoost=param_29;
N1_emberFall=param_30;
N1_pulseMin=param_31;
N1_pulseMax=param_32;
N1_blockOpacity=param_33;
N1_waveReveal=param_34;
N1_baseColor=param_35;
float3 l9_0=tempGlobals.SurfacePosition_ObjectSpaceBlendedAndSkinned;
float2 l9_1=l9_0.xy;
float2 l9_2=N1_blockSize*0.5;
float l9_3=fast::min(N1_cornerRadius,fast::min(l9_2.x,l9_2.y));
float2 l9_4=abs(l9_1)-(l9_2-float2(l9_3));
float l9_5=(length(fast::max(l9_4,float2(0.0)))+fast::min(fast::max(l9_4.x,l9_4.y),0.0))-l9_3;
float l9_6=fast::max(N1_edgeSoftness,0.5*fwidth(l9_5));
float l9_7=1.0-smoothstep(-l9_6,l9_6,l9_5);
float l9_8=(N1_blockProj+dot(l9_1,N1_bandDir))*N1_spanInv;
float l9_9=fract(N1_phase-N1_phaseDelay);
float l9_10=fast::max(N1_bandWidth,9.9999997e-05);
float l9_11=l9_9/fast::max(N1_duty,9.9999997e-05);
float l9_12=(l9_11*(1.0+(2.0*l9_10)))-l9_10;
float l9_13=abs(l9_8-l9_12)/l9_10;
float l9_14;
if (l9_11<=1.0)
{
l9_14=1.0-smoothstep(0.5,1.0,l9_13);
}
else
{
l9_14=0.0;
}
float l9_15=l9_14;
float l9_16=(N1_duty*l9_8)/(1.0+(2.0*l9_10));
float l9_17=fract(l9_9-l9_16);
float l9_18=fast::max(((N1_duty*2.0)*l9_10)/(1.0+(2.0*l9_10)),9.9999997e-05);
float l9_19=fast::max(l9_17-l9_18,0.0);
float l9_20=fast::max(1.0-(l9_19/fast::max(N1_emberFall,9.9999997e-05)),0.0);
float l9_21=(l9_20*l9_20)*smoothstep(0.0,l9_18,l9_17);
float l9_22=N1_emberBoost*l9_21;
float l9_23=0.5-(0.5*cos(l9_9*6.2831855));
float l9_24=mix(N1_pulseMin,N1_pulseMax,l9_23);
float l9_25=fract(N1_phase);
float l9_26=l9_25/fast::max(N1_duty,9.9999997e-05);
float l9_27=(l9_26*(1.0+(2.0*l9_10)))-l9_10;
float l9_28=abs(l9_8-l9_27)/l9_10;
float l9_29;
if (l9_26<=1.0)
{
l9_29=1.0-smoothstep(0.5,1.0,l9_28);
}
else
{
l9_29=0.0;
}
float l9_30=l9_29;
float l9_31=fract(l9_25-l9_16);
float l9_32=fast::max(l9_31-l9_18,0.0);
float l9_33=fast::max(1.0-(l9_32/fast::max(N1_emberFall,9.9999997e-05)),0.0);
float l9_34=(l9_33*l9_33)*smoothstep(0.0,l9_18,l9_31);
float l9_35=mix(1.0,fast::clamp(l9_30+l9_34,0.0,1.0),N1_waveReveal);
float3 l9_36=N1_baseColor.xyz+float3((N1_waveBoost*l9_15)+l9_22);
float l9_37=(((l9_7*N1_baseColor.w)*l9_24)*N1_blockOpacity)*l9_35;
N1_FinalColor=float4(l9_36,l9_37);
param_36=N1_FinalColor;
FinalColor_N1=param_36;
FinalColor=FinalColor_N1;
float param_38=FinalColor.w;
if (sc_BlendMode_tmp==8)
{
if (param_38<(*sc_set2.UserUniforms).alphaTestThreshold)
{
discard_fragment();
}
}
if ((int(ENABLE_STIPPLE_PATTERN_TEST_tmp)!=0))
{
float4 l9_38=gl_FragCoord;
float2 l9_39=floor(mod(l9_38.xy,float2(4.0)));
float l9_40=(mod(dot(l9_39,float2(4.0,1.0))*9.0,16.0)+1.0)/17.0;
if (param_38<l9_40)
{
discard_fragment();
}
}
float4 param_39=FinalColor;
if ((int(sc_ProjectiveShadowsCaster_tmp)!=0))
{
float4 l9_41=param_39;
float4 l9_42=l9_41;
float l9_43=1.0;
if ((((sc_BlendMode_tmp==0)||(sc_BlendMode_tmp==5))||(sc_BlendMode_tmp==14))||(sc_BlendMode_tmp==16))
{
l9_43=l9_42.w;
}
else
{
if (sc_BlendMode_tmp==4)
{
l9_43=fast::clamp(l9_42.w*2.0,0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==8)
{
l9_43=1.0;
}
else
{
if (sc_BlendMode_tmp==1)
{
l9_43=(1.0-dot(l9_42.xyz,float3(0.33333001)))*l9_42.w;
}
else
{
if (sc_BlendMode_tmp==10)
{
l9_43=(1.0-fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0))*l9_42.w;
}
else
{
if (sc_BlendMode_tmp==9)
{
l9_43=fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0)*l9_42.w;
}
else
{
if (sc_BlendMode_tmp==2)
{
l9_43=fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==7)
{
l9_43=fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0)*l9_42.w;
}
else
{
if (sc_BlendMode_tmp==3)
{
l9_43=dot(l9_42.xyz,float3(0.33333001))*l9_42.w;
}
else
{
if (sc_BlendMode_tmp==11)
{
l9_43=1.0-fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0);
}
else
{
if (sc_BlendMode_tmp==12)
{
l9_43=fast::clamp(dot(l9_42.xyz,float3(1.0)),0.0,1.0);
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
float l9_44=l9_43;
float l9_45=l9_44;
float l9_46=(*sc_set2.sc_DrawCallUBO).sc_ShadowDensity*l9_45;
float3 l9_47=mix((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz,(*sc_set2.sc_DrawCallUBO).sc_ShadowColor.xyz*l9_41.xyz,float3((*sc_set2.sc_DrawCallUBO).sc_ShadowColor.w));
float4 l9_48=float4(l9_47.x,l9_47.y,l9_47.z,l9_46);
param_39=l9_48;
}
else
{
if ((int(sc_RenderAlphaToColor_tmp)!=0))
{
param_39=float4(param_39.w);
}
else
{
if ((int(sc_BlendMode_Custom_tmp)!=0))
{
float4 l9_49=param_39;
float4 l9_50=float4(0.0);
float4 l9_51=float4(0.0);
if ((int(sc_FramebufferFetch_tmp)!=0))
{
float4 l9_52=out.sc_FragData0;
l9_51=l9_52;
}
else
{
float4 l9_53=gl_FragCoord;
float2 l9_54=l9_53.xy*(*sc_set1.sc_CameraUBO).sc_CurrentRenderTargetDims.zw;
float2 l9_55=l9_54;
float2 l9_56=float2(0.0);
if (sc_StereoRenderingMode_tmp==1)
{
int l9_57=1;
int l9_58=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_58=0;
}
else
{
l9_58=in.varStereoViewID;
}
int l9_59=l9_58;
int l9_60=l9_59;
float3 l9_61=float3(l9_55,0.0);
int l9_62=l9_57;
int l9_63=l9_60;
if (l9_62==1)
{
l9_61.y=((2.0*l9_61.y)+float(l9_63))-1.0;
}
float2 l9_64=l9_61.xy;
l9_56=l9_64;
}
else
{
l9_56=l9_55;
}
float2 l9_65=l9_56;
float2 l9_66=l9_65;
float2 l9_67=l9_66;
float2 l9_68=l9_67;
float l9_69=0.0;
int l9_70;
if ((int(sc_ScreenTextureHasSwappedViews_tmp)!=0))
{
int l9_71=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_71=0;
}
else
{
l9_71=in.varStereoViewID;
}
int l9_72=l9_71;
l9_70=1-l9_72;
}
else
{
int l9_73=0;
if (sc_StereoRenderingMode_tmp==0)
{
l9_73=0;
}
else
{
l9_73=in.varStereoViewID;
}
int l9_74=l9_73;
l9_70=l9_74;
}
int l9_75=l9_70;
float2 l9_76=l9_68;
int l9_77=sc_ScreenTextureLayout_tmp;
int l9_78=l9_75;
float l9_79=l9_69;
float2 l9_80=l9_76;
int l9_81=l9_77;
int l9_82=l9_78;
float3 l9_83=float3(0.0);
if (l9_81==0)
{
l9_83=float3(l9_80,0.0);
}
else
{
if (l9_81==1)
{
l9_83=float3(l9_80.x,(l9_80.y*0.5)+(0.5-(float(l9_82)*0.5)),0.0);
}
else
{
l9_83=float3(l9_80,float(l9_82));
}
}
float3 l9_84=l9_83;
float3 l9_85=l9_84;
float4 l9_86=sc_set0.sc_ScreenTexture.sample(sc_set0.sc_ScreenTextureSmpSC,l9_85.xy,bias(l9_79));
float4 l9_87=l9_86;
float4 l9_88=l9_87;
l9_51=l9_88;
}
float4 l9_89=l9_51;
float3 l9_90=l9_89.xyz;
float3 l9_91=l9_90;
float3 l9_92=l9_49.xyz;
float3 l9_93=definedBlend(l9_91,l9_92,in.varStereoViewID,(*sc_set2.UserUniforms),sc_set0.intensityTexture,sc_set0.intensityTextureSmpSC);
l9_50=float4(l9_93.x,l9_93.y,l9_93.z,l9_50.w);
float3 l9_94=mix(l9_90,l9_50.xyz,float3(l9_49.w));
l9_50=float4(l9_94.x,l9_94.y,l9_94.z,l9_50.w);
l9_50.w=1.0;
float4 l9_95=l9_50;
param_39=l9_95;
}
else
{
if ((int(sc_Voxelization_tmp)!=0))
{
float4 l9_96=float4(in.varScreenPos.xyz,1.0);
param_39=l9_96;
}
else
{
if ((int(sc_OutputBounds_tmp)!=0))
{
float4 l9_97=gl_FragCoord;
float l9_98=fast::clamp(abs(l9_97.z),0.0,1.0);
float4 l9_99=float4(l9_98,1.0-l9_98,1.0,1.0);
param_39=l9_99;
}
else
{
float4 l9_100=param_39;
float4 l9_101=float4(0.0);
if (sc_BlendMode_tmp==10)
{
l9_101=float4(mix(float3(1.0),l9_100.xyz,float3(l9_100.w)),l9_100.w);
}
else
{
if ((sc_BlendMode_tmp==3)||(sc_BlendMode_tmp==16))
{
float l9_102=l9_100.w;
if (sc_BlendMode_tmp==16)
{
l9_102=fast::clamp(l9_102,0.0,1.0);
}
l9_101=float4(l9_100.xyz*l9_102,l9_102);
}
else
{
l9_101=l9_100;
}
}
float4 l9_103=l9_101;
param_39=l9_103;
}
}
}
}
}
float4 l9_104=param_39;
FinalColor=l9_104;
if ((*sc_set2.UserUniforms).PreviewEnabled==1)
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
float4 l9_105=float4(0.0);
float4 Cost=l9_105;
if (Cost.w>0.0)
{
FinalColor=Cost;
}
FinalColor=fast::max(FinalColor,float4(0.0));
float4 param_40=FinalColor;
FinalColor=sc_OutputMotionVectorIfNeeded(param_40,in.varPosAndMotion,in.varNormalAndMotion);
float4 param_41=FinalColor;
float4 l9_106=param_41;
float4 l9_107=l9_106;
l9_106=sc_ApplyShadingRateSimulation(l9_107,gl_FragCoord);
if (sc_ShaderCacheConstant_tmp!=0)
{
l9_106.x+=((*sc_set1.sc_CameraUBO).sc_UniformConstants.x*float(sc_ShaderCacheConstant_tmp));
}
out.sc_FragData0=l9_106;
return out;
}
} // FRAGMENT SHADER
