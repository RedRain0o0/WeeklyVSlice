#pragma header

uniform float amount;

void main()
{
  vec4 color = flixel_texture2D(bitmap, openfl_TextureCoordv);
  color.rgb = mix(color.rgb, color.rgb * vec3(1.0, 0.6, 0.6), amount);
  gl_FragColor = color;
}
