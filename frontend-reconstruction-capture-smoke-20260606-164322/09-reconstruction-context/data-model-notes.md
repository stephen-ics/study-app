# Data Model Notes

Models are inferred from sanitized frontend network responses.

## Sodar

- Endpoint source: GET /getconfig/sodar
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| sodar_query_id | string | unknown/no | "r6YkatW7BfXDodAPrsPEyAI" |
| injector_basename | string | unknown/no | "sodar2" |
| bg_hash_basename | string | unknown/no | "id_25802" |
| bg_binary | string | unknown/no | "HOqPiN/id_25936/5PauMzRFrS8VlPNfW2ko7OOtk/N0P+W4rkN/id_25937+id_25938/id_25939/4+lUaDjipGdcTKszaUfIiCGz4LdMr/id_25940+id_25941/id_25942/khicBM0eXvEJ637gj/id_25943//id_25944+ztyZzZa/2GVCwWtibU/zDn7tkNEoZwI/Ab5ErLRkuwyQD/id_25945+yqu52gKbQQalfAxXZcrVgg/id_25946/kb5bBLfkAdqIsAiv+9EhY6LTRDALjriUvwP/MXQMp7a7MkrwINkTM8BKb1Jfuoav/wwwCr7by/agz4oAPu93d9mM9eEhznrMMSIh/id_25947/mpqizSgxV+id_25948+id_25949/QmlIlfw0YZgaqNBNwA/id_25950/iWaf7df31kos6MuVXAB+BV6/62+id_25951+dU3KuiKKL09siDiL+HZTD4aW08L7IRzUax+N5ZBQZrIWc0DDS0fC8svO/XvQDiwhBXF3cmbGqFnyiquQysX8/m1lR1ozhCRszI8mO5LN2J+pIEnZi5E+9Vzv5CqQy/9Rb4Ef07zor/id_25952+id_25953/id_25954+2Z+IXvexbYFDL8uNNsnSj5ZFbzigkodw2+lzZjjV4yI/odqmm73RMVBm9IqG4QCadAE8KN+id_25955+Cb8/Qqa5RPnhAILdtcrHxEMr3TZE/id_25956/Jc7CJQ3he7GtDshWp+id_25957+ERlRI/id_25958/utt/id_25959+1yKzueYrK9+ek7Q+macfxnlfn7Dd+id_25960+uUd9IvgCIf1xobr8T4Gm0M7OB/A45r8O2cygzr6GM47Y7CVW4XNxI9ci+umKs667+id_25961/s2X5OctuE+nt3Xt4WFRRWn3+mibCuKTPlB9OH4dxlv7WKj+Ic1jBYjZBR0PVR38R6YgP1k0n1Zbz+0Bq1xS2zVSlvaCmZ+cd7XdnRX+fPUu2DMGJcqg4gGEwAPK0UDdNA3u+id_25962+QKCKmwvEGRvCiglUtbq2/eT3hNk7YByUCd/id_25963/ZidRPEt7rQg+KbsoY014SnBHXkf5NsyhXlmR/id_25964+s+2lAuXI/WFCIgIZhxBfmYOQ6ubPb+id_25965/NQbaK+sH9e9bUEstFs6e00yB2lSG0E9Ni9tb/id_25966+As9KJI6GKh3Zokeu79HSLqqwz+id_25967/id_25968+id_25969+Yaau2jkYdCCHw/dW/id_25970/id_25971+iXCp6tDx3VDo/id_25972+id_25973+id_25974/id_25975+32sffU23LqMepFzet/9d5GhB6hc+Q9a/id_25976/WJH72K25sxTizV//NH/cl6AoGj5nWcUGDHgDU5WH+4QQg/pAnomHgw58XrhoJBZ67pj1/9Z5EyICjyBWA+ZWREBr4yDRKVgKdPrROwX+YAeZtAIK3cMdmCMn1zv4TIVoSBiryPu/+id_25977+VeDl70bidVr1+id_25978+VMWF1oqcSawLxqAu9K5h06UAMP9mT/id_25979/C53SxlFlhvgaNubk1+vP4eSV77AQ8dKNwU1lcQ2vqkRedm+F6azbz38OMatZI1aoKz/sHvcd41B3qpSqXSScFUFm8+/id_25980+xovfNkR/NpO/0ocUW1vs0ML+GfYpeNYsyu7IBaJH9KHs5RkF+id_25981/id_25982/id_25983+Dk8GBusswmvAWqD1NrdbkJQP8g/hQMC/id_25984/3UrO+GNWWI5puK678P3SFgAvUf+id_25985/5/WzKFj0MItJ1iMqjNOr78ILE776T+je1aayKSHIit+id_25986+PrOg+NGIx1tdICX6M+id_25987/id_25988+ZAq0Jt+gXWOIWzJIZH7OWi64gRhUOlXct+elg8C96S+id_25989/+id_25990/zq7ld2LNH+boli5WVH1z4rZmnWy4DXgdBT4yTPj/j7crSSYe6pPzn/id_25991+FkCL6pH62q7NG4Uk+/id_25992+TivXPVhcofMeDmgvxilPa/id_25993+qnh/id_25994+WUwwyFKh/Htt+hklwYKmCSdblNfCb5AVxZp8Qie08vSb/HFr08EgQNSLo+jMPeVmCoytCph/QpJpBc+9oWyp1+id_25995/zEIZ1CCpMh/ztKhZKbQ5uYO4uS5RBr3p0/IYWJGhBRlWi2aR3aG/id_25996/id_25997+MWTxOBqZEqP/WS301c0CT8gvUAaimyafaTwOC+XIdtjH28WWjVo9kOq68Bc5F+id_25998+nMOlCRGRRDlwcOj/nYTF1OU5o4XHo4TJrNAHiRhFiU+id_25999/UeJrT7jcVo/vMMVboFZMfy/id_26000+UakqWq6aaeiDjzyLkfE2+Q26u0xtxKfCiTC5Z5c+wYqfan+id_26001/HTgc0rgzs/A8+id_26002/rwEr3Gy0HTu5QZyH6KxdvK6W0Q+id_26003+rcIco5TfLiSg3/id_26004+f6PzeqYndBI1vORhpgW8JyzB+5N59EEqgNzo/PVipM8Hy6iN7iKj+id_26005/R4Igb0XC/MSvis5bgxB95/id_26006/4alBmjq8NuLoq/id_26007+O/id_26008+id_26009/S0jZreYoyRPEuFA/dKWwX9ReuM3nYdHuT16Z5n+F3Ah8EMOEgcuZhRtBrkOf8/VgEe3bh5EJ4xkXPSXvaGcWl46U4+id_26010/id_26011+n4wM/NvEDAfTY/id_26012+id_26013+vkDzJQoIcEiof/AJgAUoWgLlexIu3rUOrypbw7mLhDq/id_26014/o7TcIahmVCHrzdtZkS6TIGEqV+id_26015+id_26016+id_26017/EAlSiTEfyMntWIDGZ7EyflKN+L7/oq0c/57v0Iz+SMYHj8RDPB6LCIhUifB59+id_26018/Iq15V+V8c1Zrdry7loa79+id_26019+PD4hNHCsw3nqJYY0rtVJ/J2j/id_26020/hQ60CWjUz3wsaj/Z7fMPBJxxO7Ky6Al81paqDKKSujF/6ut8uNJCsH7P1CaelKnJi0Rb5IRM/QiRUv8iVzblKC3ASqz/TmSKeUhNYl+ZYZ2PU6ug/f7S1gnG546CR0YVIwUhmMyHp/id_26021+id_26022/id_26023+60HSGuNLI3/G5Z+id_26024/8j0E5q1GRBH8QVSdivOzDX7P/id_26025/O7vmBVILPbTau03N09bDCGTaCy+id_26026+cjnYCL47C5DMv+a6GNH/id_26027+id_26028/4+MG75qOS/Bssn8sd3Vh8+fdUiHFPeJ3xYtCz67CRScq3Es0nlJ1n/dbdU1C3HO2BG5NFpxOxN+GZT0sGsGpi9I2H4ifLm7PNO+id_26029+8nTn6YlTJV/Q/QIOpM+id_26030+GDw+/id_26031+SDpVMFjiN0kKTN3m/id_26032/id_26033+N9belANVNjnEK/id_26034+id_26035+E/id_26036/WsjTtcdDcNX1FA554WBank/JIph982cd3crjTS9dFbE9+id_26037+7Jo1cRIkqFNSwk72OF8HwxouL2/id_26038/lgD+oHUU/c/quqNAr61SbjrKFiMwyB+id_26039/id_26040/id_26041+id_26042+BQzhuRjFZIjbKBOJc+id_26043/id_26044+iR9+id_26045+gK52DgJUp07ugEvI9BZ9+U0OooQ1dltcouy2m4zeMotXciIn+id_26046/id_26047/luj+uOap6cUclh8hJN3gNaYGt8S3prKU/id_26048/2yCmuM27CK5Gk01cb+sX4+id_26049/9cvQu74GjKGw4luoOQBV2e+id_26050/id_26051/3z9m+id_26052+wdqHSV8yKEIwF/K+waVQ+DOelgWgXy0bm4FbB61k8OF813+id_26053/d4aC1N+id_26054+dPH8iParsm3yeK4hwB+id_26055+R4nSlQf9fQqPd9/6O2QUaXC1/id_26056/QtRwk77qTjhfOcEV5ZkA/N5U685Emm02B5yQtAZmDKywGLvj8DVH/5LsgHlEUbBW0G5e8v5J+id_26057/Ftbq/2unJiISPiat3/9xIa0EozaT58FaV+ETDLzEPOi/id_26058+N5e8mHThjBHTH+id_26059+id_26060+id_26061+id_26062/id_26063+id_26064/1DEukf2/hCSTGGWaRQlIUD/id_26065+id_26066+id_26067+id_26068+id_26069/SPndUkbgXp70VCYWy79r/AeW41rWVrA5ru9ETlP/h/id_26070+ExeWV1/1Wd4ww9N/id_26071/ZpS4v9M2F+id_26072/t6zxQUrQ+C/id_26073+FTARfouSPoc8dLt/e/TEm4mue87mbyaZQ+id_26074+id_26075+aqIKNmzfTdiN7yFRIw2QEx+r3E7Lifpk9+WX/id_26076+PCZmTQkKsA4iOepR+Wlx2X4Z4s/0rpbjy/snlU29M+id_26077+3n3XzxhmFQP8yOXCvK5nW/gSdN067wcFpITVGjGOdtxbECnKCj++kbUwBTPXQ+id_26078+id_26079/DsQx4O3ru5MrMIf93IzSP0G/2+v2pWgthQc/vS/JQpaVgODy5KTN7gNi/id_26080/id_26081+id_26082+/Nw6Z64+id_26083+id_26084+YJOVJlsaiE3wh8Cts/Jyg/id_26085+id_26086+id_26087/GeCzviDSdysfqOkg+TvxKZv8cj18e+ESfRr/Wfj5/id_26088+8Iu1T1CHO1QJ+m6TfCP+id_26089+P+id_26090/lTHoLmd1e84rehHB/BS678970PV/+id_26091++2ZWjzsjyF7IesDxOcYS7cLekWfbHuc/fGafSR4wzGO/BtLkCXNKDX6Jlmbh03om4+id_26092/XDff9DgmuL7AdXHuEPi9TYOirXM/WCvAahHPSYkEa/id_26093/EWEt5fSTvJM+hk1hWxKe+RNeiY4EeI9ctRPhprPT7mZbc+gQDwpS1Y+ikF9+9S8VDhwIztItDxw/id_26094/UaTihyO9SEL9Gvc8ZuFTjV8Pn/iuE4Q0mBtknizWJE/I/id_26095+id_26096/Osp4i7t/id_26097+id_26098/ui4HGgb/WycoVOcSRRilYkSeaIq/GHMSf8BANiicoR7WQPh5Hv2xl2LcsCJ+wMlblnf/JUV0u+id_26099/MRA3DpPMhdxz6/BeTZHFmHURdZrjHir9ocNycgM+ZTbNpr/id_26100/+id_26101/40So6R1ActxMZGN1SbP+GlrHn86bawehIXn9mvvO7ABbrWAuQ+id_26102/G+id_26103+TRdJTl4iERg8Bwx9lT78H6uSTZ4Sm+p4XmOOYk2DG/id_26104+id_26105+id_26106/id_26107+id_26108+CbdFSTWEt1A3+id_26109+UHNCkn/id_26110/id_26111+id_26112/+TOkEpBKUkjvlWO4ab+pPa8/id_26113/2Uf0ZvcTG4ccYlvZkg6L+oPf92NMcDiU7WTJgQJ6ArN/p2vrOi5FU3HyGz7lbfpT7a0yiU1XKCR+9appfw/id_26114/wI62UAi0jdUQKcDjiMfu690/oKtQnnHy5Js/5ZgxbwqB+0jfOkTxIAUH59ly61ZCG+/H8yI3YWKZ9VruwQnJDXo0u+gX5JposSouIInmPrxLbw3pL4BR+Krcmvtgt0I4pKW4kTUvimBiD+eH0DBb6RcPy3WFWsc+sFklLeU1PKMqfLNXmXw1/sWLU3W6ygH45JieqZZ8xeuaB8XBb/id_26115+BW17Ipr3+PItOYBUhUkqX0lBeLcashgFnGxpsgP//id_26116+id_26117/UmfytsnZwvMfYbzv/id_26118/id_26119/id_26120/5b09/qsj/0l+id_26121+dlUWTr0g/h3a2qaYbaDy/DL1cSBEUXcs+id_26122+4sN7MeiCkKj+VHE01z/G3QozuQ9AE+rLmQ/id_26123/id_26124/id_26125+id_26126+id_26127+5AeGWQSkhIfTtrTVdl4VRPG1rVDi6bq/0rqx2qZCQ5ZDy7LCCM5tt6Rpnb+id_26128" |
| rc_enable | string | unknown/no | "y" |
| bg_snapshot_delay_ms | string | unknown/no | "500" |
| is_gen_204 | string | unknown/no | "0" |

## Envelope

- Endpoint source: POST /api/[REDACTED]/envelope/
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |

## Envelope

- Endpoint source: POST /api/[REDACTED]/envelope/
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |

## Envelope

- Endpoint source: POST /api/[REDACTED]/envelope/
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |

## Root

- Endpoint source: GET /
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| dealer-g2[] | string | unknown/no | "guc3-dealer.g2.spotify.com:443" |
| spclient[] | string | unknown/no | "guc3-spclient.spotify.com:443" |

## Root

- Endpoint source: GET /
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| dealer-g2[] | string | unknown/no | "guc3-dealer.g2.spotify.com:443" |
| spclient[] | string | unknown/no | "guc3-spclient.spotify.com:443" |

## Events

- Endpoint source: POST /gabo-receiver-service/public/v3/events
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| errors[] | unknown | unknown/no |  |

## Events

- Endpoint source: POST /gabo-receiver-service/public/v3/events
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| errors[] | unknown | unknown/no |  |

## Sodar

- Endpoint source: GET /getconfig/sodar
- Component usage: routes https://www.wonderspace.app/p

| Field | Type Guess | Nullable | Sanitized Example |
| --- | --- | --- | --- |
| sodar_query_id | string | unknown/no | "t6YkatvFK-yJzLEPz8KiqAs" |
| injector_basename | string | unknown/no | "sodar2" |
| bg_hash_basename | string | unknown/no | "id_25802" |
| bg_binary | string | unknown/no | "id_27393+id_27394+5q/gHBx5PyGkbQX/id_27395+id_27396//id_27397+id_27398/id_27399/id_27400/id_27401+eGsOTPNdMew+id_27402+id_27403/h3gBslHgIq2S22/id_27404/+zBYNwO6+uYh3g3zaEyGEmMdzqg5pF/EbccTv7rfajLc+QnP2DBxEKXPrs/id_27405+id_27406/WeP2tzMEWWyD2cNWN5I2f/id_27407+EQUw+id_27408/id_27409+id_27410+YKcDnNxKftlV3XZ6PhuEsB5SCk3cN+id_27411/w5DNSWEc4DYuTGFAzlIQi/id_27412+id_27413/UWe8I/8qbXTXMOvT4qlLfUPZouvnwc80y4Cv/R76IbPCq+d7hDyJnE5LoEFv+h737/8i4QRCMO+id_27414/id_27415+id_27416+id_27417/ANTGB+/mcN+cu5G8/id_27418/id_27419+id_27420/bxJ+id_27421/fW2O5RursfKeQO2kr2MD6OJ+27dT5TnpIyR1bYnXDZb+/0/PF7YzW+woXqhIWvQBQCMv8GB7cPnLnMU+id_27422/WeKxCjXuQi5rJb3rEA7xl/v9cQVpa1Job7s3zPorlPFsjT/bKWxmxLQuSFIpFoHNtUuguGPI4+mnWLSBkRHVpA8GED5h8k/CI+id_27423+id_27424/id_27425/gx7dmLlahb44WIvhVSmPjl1msbDdIvp+SSzMueRMIiisHPHVbIRKvP1RlE/ybBT5wZIwMvaTeAks/id_27426+id_27427/id_27428+Ih5uQXocA/3ddLAatH0oYSwrAdBjSGhK/G0jXq/BQpLluLlM8NfrRdhH+CrcrKz073SQnzES1Y/id_27429+LD/id_27430+UIN+OFp7DXWKwVxm6bZAdkwWHMy/qrEYmK2+unEsN+KuDP7fllN/id_27431+id_27432/id_27433+cdCI7n304G/TlS5hON/v+S+id_27434/id_27435+XdHGnQ7CAR8m43EaMnlpxifsV2s+id_27436/oSDZ4ZenfHXsy/5iIahoZMWSMV2gB8fseOocrBV+FbTnAuZA7rJJ+yehw6BKjAbcVnlT+k+0lrr++K7u4A8Mpy+kw0YKUvZpnYHk425lzJBLjOp+W7ZcbWUun+id_27437+PpmUPTyoqv+tr7dpzpskM9T/id_27438/id_27439/bLfVLH15hbcArV+uVI7DFasYNkhIjROOgr5xW+zQi//id_27440+id_27441+leP5PorsfwDgVeR8/id_27442/id_27443+JIGw5P4lnKBrkN+Y+VQocnhRL0om9S+BsslRBn/id_27444+9H+id_27445/dtVnmCg3MkTBig+QP1cKugUJc1OMWV0EY+id_27446/id_27447+Yci0P7itAEYP5xIGd9+id_27448/0sq5VvXzvWCiBAfOymekEmM++/5SMh1atHjRW3zOUuo+6hkXeiWCg+yZiqabVADz/id_27449+id_27450+HIZm1lgC2LKce/id_27451/Ymgyeg1NSMRK0IYUeKI4YB+yobs5Jt2Ugr+MOJAcCL5fYtu+aUsmb/0QAWvTNgTiV/b1IqI6J69y3CGAJvXy3mP/BiFPxYtbBywV7AH/fXCgxBPbF1Fk3ceb/id_27452/id_27453/6GdrfwVGZ0H6XyzLs/XQUarc6Qxz5B1KNBaXQoHAkSfOoqDai+id_27454+P+id_27455/id_27456+id_27457/Es3qucL6lt/TjKi+oan+id_27458/id_27459/lSBI5/id_27460/2lOgR/h2Ona2LPnBkwovdmtrbrY+id_27461/id_27462+RMwuHoXg+mVtT/w7TOlOYUIq2Lx0cFd9R0pUT2QU4x/M/ho6I7kDvrTRMVep+mL+haNC9XeMPBv+id_27463+25nSn2Q8eaKYEf2Wg7GEmb8SxLzzNT+3ZNYoNi7/id_27464+Dl3X/po16XgCXwGHok+id_27465/8euDv/aTLMSwjqEf5PpL78/jibE8IIyZdib0tavLfHfEIcfun6mQm+dSXPrGdOxkpmvV73SU3/id_27466/VrOh+XyYnyqB1ZyfKMthQVgKHhFs8j/9W9G/9uwKeQKrFp+id_27467+Lpb/UmM3QtTwduF1uyB7764wYAisi5/id_27468/id_27469/h7qc8vzEToeUjSYxlomDK/id_27470/0JRQUBahNMqPT4cYV7cPS/id_27471/id_27472/id_27473/sLLVmmoIaqgvm1kE+id_27474/GZwWcRlRg8dlo+vF9leqeLMGc4FskS1f0BkCN/id_27475+RhT1aMfq31D7r2zt/id_27476/id_27477+id_27478+id_27479/id_27480+id_27481/id_27482+id_27483+EqFEc6uDyIAW/Yq3y/jYpycxHaymrDWeKMbwwkYvx5Ts/DzibZi0I3K71HhaZ4PG8vDkTQD+id_27484+id_27485+9+Da/pxBh31VL1iDcr0BJgT/PuQYW3QqdHSxrtezSJ34cW3FO4/P0MbpPQubyFb2JMpvMP4wT+id_27486/26pVu0gQnTGU3R/IJUKjCZ3e3RJUV+P8nibull2c+oFjE1+fkp+jFWDJnzMc2dJEbdo+ue6Z66E45QkNR/sDPJXHckZLIy6vPnF+ONsE/sZYDrXhxV/QDHr3ZL/id_27487/59+F2p/id_27488/id_27489++HwSDm8yiYPICTBcYaRUG+6THmUSCcy8tXGMhAE//id_27490+xwuDaFbAQMHVy4fGR4cQv+Fp9mjjThOL3/z784ZC811SOT1HvJYsUY4im+2loVFevmDrWEC0PHmh6DWS1pMhDt/mA9HqZ0f3uuH932Mw9fWkiaDxP4S/LOa9+ta7JOkM/id_27491+tkHyB+pR4SL2fYdKgEsxsLu+NtI4CvUhydDH3dk/id_27492+X+D0pC/id_27493+id_27494/53ql/7rUJ6XT+id_27495/id_27496/uh+ee6xWYCHacE/C4OrFyx8mBn9vV+spepTZTRnDpDso6KQWA/puGNJCOjmnHUD+jIvifEmFRCQ/Nl+28YRNEWsjmgDZe/IN51ng8X+SFBkdDZUdl2HRhRSRvim2ouHgf5Juj+id_27497/ZYy2mDnhKzgpLdaYg6/a5FVvQt6UxwFHNqGEFJ1AL01/id_27498+id_27499/id_27500/xymgehYJrWCeP4H4DCPR+id_27501/id_27502//id_27503/id_27504/id_27505/Kcioor7MiKpab4Ok712gLl0/U3gtBL0bPNHYuM/id_27506+id_27507+82w35nNCptgzF+X5JAVOd+pF1s4XFbpOWZg1Pvtl5UfKzbZF4+id_27508/id_27509/id_27510/MtKUXWOK9EtdJyPVw4Vu0ALx+uMr0Bz4CGbUPr6VJAMIX3bJ/joLcViS5YKwrg3/flT/0YHOPcb2TxCaobFyclOt0itQA+Loh7zst8wcQ1J3tcDoKcrJVUp+id_27511+OPvQTRsJltsfE8i/id_27512+G6QV5yGaniJdIs5IZmyUZ/id_27513/YSczwXo+mbLzBwQnfcd+QSV/F19tPaIPYzZWEeZvfxwEPiRHqfYaOl+KdA5SxdF7fWYZrzdHsPx1s/mPeKrtrDmCqFfXemNmed5vXsnyJR6GF+4SF1K2vVRmZrrFKfQzHwS+id_27514+rZOYNAPgw0qZtARJWeD8IW/2eW3WRMvD+id_27515/id_27516/gb+05lmUMG3hYKgrysA+id_27517/3f+id_27518//lP5IdoxRbswu+yaIiZ/WWvE2lWxUhwz+id_27519/FzZq7SIvY/JdCnIP7wS9OlWgZ5FUYe3/U8gsz7k9+id_27520+FehRT8WTPOytUTHKG1sqXM+id_27521/7cBvzNATxEYXEO8gZYNqgWFl7HsdsQ+id_27522/id_27523/id_27524/vBoYFX8pVjCZNnczbca+DRsUve+id_27525/+Ng/l8cCU75tcIFfaJtFja94k/id_27526/AiHMZx2eIVEfKvbJcYAw1PanTaAv/isrgOvogDA/id_27527+id_27528/id_27529+w9Kg3h+W3ZUEx79/PnzzFMo9ShkNiAxUEcNcFlKbEZpTFPy/Z2/id_27530+id_27531+/id_27532/1BzX3efb/TBQ/id_27533/id_27534/d7ywySWPSr7P+zqjGF/jZgusIHZ8Ytli/id_27535+id_27536/id_27537/id_27538/Zub9TEelJlXP58xqa2NkUgBcUqKY+m4817ohCQBAs7kV8Kb4+id_27539/O3YZJrz7+id_27540+id_27541+AaxhE6pBANq8O8g0mSD7ExPCcGVxJm9/moPf/id_27542+T75iNwzacxp1rtoWOKhVy+WepG6D2qAjadC2/5OK87d4NY70Bp39FpTHsrvLgrvyFa/GcHp9oIABd+id_27543/8E/id_27544/92KiCZfb+id_27545/iggfN0Qw+id_27546/KIiCgo7A5AK+dYydTt3pIyC6lo0+id_27547+IHAFgWhgMFjzOo/2Uju43hjwgH+id_27548+EikGUK9+PW0SEohcxG3a4g17tAUrVnB+c+id_27549+YeYbItpL0H5oc1lOzo3uFW/id_27550/0bFwwxQQhe2W34/zCXFeHUFrguZbKW9wYoe/89fm/wkLzuae6WSE5fZ2N6+SEVKhBys6aJWaebPxAZ4G/c0LboMbvS0V9H8KRB3HG3nydnz87n+uDw8JbriKt/id_27551+9V2hYSklog7RyHeNEYNEBRwGNAw/x7ZZu64uIgl0PQnT5DbgvM5C1IW+Dy3IwH3fyzvdrMC/id_27552+id_27553/id_27554/id_27555/WgYPZnK1PEhqYioP8TrKFA/GAK8QbeCiDD+AHk0rmE3WiyYnbtog2aeMePdM+id_27556/4ZN2m4ZxMP9x9jAdzCjx2YV/id_27557/id_27558+iojztAhwkylvhrqi+id_27559+Q+jYjp76hfdoXQyVrpxkzDndX5i9JaedK+sVJKQBcAD2PiNVajnetGB/9avLeDfv7lGmln2ul8wrE+DQUZqULBrIsyTM/JbnKJFLUEnnvX5c0G3P+xZKUvwK//id_27560/jELwu0vY9oMXewvfHdLrmr+LVBhWN1keHp726L0wsUxD5m+ERnKfay/id_27561/id_27562/rk2f20cegYoSiv5+id_27563+GGHYTRNVfxsoFEtLT9A+id_27564/tM8acG6Hc76sHFcc0ZH0Oj/4W7sGXIUrM9wAj2/BOs/bFK7LiJ3CNmHWU/8uefXf4Ek+id_27565+id_27566+lNmEqqgjtruWyWJLqh/3rXMhr6vfarMJrWCs0+AXEsvzwCkVBZYtsMYSf33g4+HIizbG+id_27567/uR2Xa7k0VWEHtZAq60GUFmGhJzy/yquA5dLyo3zEAEJEzmaLhoh/id_27568/id_27569+X7bkpwwpiUJ68ZVgCEileAjLJktlf/id_27570/HFLITgwE7QZK/jk6g1I6O6/ZsWviP/b6Noc9aKDDSpQDhOgxGRMmG0zVOdb+VPY+K2TzIlT39GQh7awf4+YKmdcBi/7CACoMsQbxn7q4Y/KbUDfhlTAg2t5KyByXz+id_27571/W3Y8mahh4Rw+8UbdyZbvloQcLnd1zbBUXel+4J+HPXTxl1z5/id_27572+kP7p7mU4WmBG4Jpb3KSjgQ3qAL4w6+id_27573+D647UdXjfIuay/+u8yyv6PprbzbMpVGe0fxO+id_27574/Npved1UblMXhXa72ZeLa62sQ9Y+awzo1HmICMnpfsBbYFfp37b+wmUBZCGuQjCmVs6a2eav/55XZxs+h6Z8/id_27575//id_27576+IRlx4qgG9Js0n3TwHP06Cj7SeHYjX4/2TJom6A5nzH/id_27577+r4uVqrxbe2rRUzzYAyqV+eOOXH2HwAUHcUVFvS6d+id_27578+id_27579/id_27580+id_27581/id_27582+id_27583+BFRabBKBPD+DKbI1ZNHK0Amj1H/vU6tAAnk4d0ZIItpK1xM0/+id_27584+id_27585/rV6g7dLhKKtnyIvL7/cytXVw7+iDMfs5l0SD0rp/id_27586+pZTYCyB4Uv3Yp+id_27587+id_27588/uI1PntdF/jQqZblW+Un53kjnYYOKLF5DP/id_27589==" |
| rc_enable | string | unknown/no | "y" |
| bg_snapshot_delay_ms | string | unknown/no | "500" |
| is_gen_204 | string | unknown/no | "0" |

